import os, re, subprocess, time, xml.etree.ElementTree as ET
ADB = os.environ['ANDROID_HOME'] + '/platform-tools/adb'
PKG = 'com.oboy'
os.makedirs('shots', exist_ok=True)

def adb(*a, binary=False):
    r = subprocess.run([ADB, *a], capture_output=True, timeout=60)
    return r.stdout if binary else r.stdout.decode(errors='replace') + r.stderr.decode(errors='replace')
def sh(c): return adb('shell', c)
def shot(n):
    open(f'shots/{n}.png', 'wb').write(adb('exec-out', 'screencap', '-p', binary=True)); print('shot', n, flush=True)
def nodes():
    for _ in range(4):
        sh('rm -f /sdcard/u.xml'); sh('uiautomator dump /sdcard/u.xml'); x = sh('cat /sdcard/u.xml')
        if x.startswith('<?xml'): return list(ET.fromstring(x[:x.rindex('>') + 1]).iter('node'))
        time.sleep(1)
    return []
def find(t, exact=True):
    hit = [n for n in nodes() if any((v == t) if exact else (t in v) for v in (n.get('text', ''), n.get('content-desc', '')))]
    return hit[-1] if hit else None
def wait(t, sec=25, exact=False):
    end = time.time() + sec
    while time.time() < end:
        n = find(t, exact)
        if n is not None: print('see ', t, flush=True); return n
        time.sleep(.5)
    shot('FAIL'); print([n.get('text') or n.get('content-desc') for n in nodes()]); raise SystemExit(f'not found: {t}')
def tap(t, exact=True):
    x1, y1, x2, y2 = map(int, re.findall(r'\d+', wait(t, exact=exact).get('bounds')))
    sh(f'input tap {(x1 + x2) // 2} {(y1 + y2) // 2}'); print('tap ', t, flush=True); time.sleep(.8)
def alive():
    assert sh(f'pidof {PKG}').strip(), 'app is not running'
def launch(): sh(f'am start -W -n {PKG}/.MainActivity')

print(adb('install', '-r', 'app-release.apk')); sh('logcat -c'); print(sh(f'am start -W -n {PKG}/.MainActivity'))
wait('Saldo Oboy'); shot('01-home')
tap('Mau ke mana hari ini?'); wait('Kebun Binatang Ragunan'); shot('02-picker'); tap('Bundaran HI'); tap('Monas')
wait('Promo OBOYBARU'); shot('03-booking'); tap('Pesan OboyBike', exact=False)
time.sleep(1.5); shot('04-searching'); time.sleep(6); shot('05-to-pickup'); time.sleep(9); shot('06-arrived'); time.sleep(8); shot('07-on-trip')
wait('Sampai di tujuan', 60); tap('Beri 5 bintang'); wait('Terima kasih atas penilaiannya'); shot('08-completed')
sh('input keyevent 4'); wait('Mau ke mana hari ini?')
tap('Pesan, 1 belum dibaca'); wait('OboyBike selesai'); shot('09-inbox')
tap('Aktivitas'); wait('Monas ke Bundaran HI'); shot('10-activity')
tap('Dompet'); wait('OboyBike'); tap('Top up'); tap('Rp 100.000'); tap('Tambah Rp 100.000'); wait('+Rp 100.000'); shot('11-wallet')
tap('Akun'); wait('Mode simulasi'); shot('12-account')
# Start a trip, close the app completely, and check that it finished correctly.
tap('Beranda'); tap('Pesan Car'); tap('Lokasi jemput'); tap('Kota Tua'); wait('Mau ke mana?'); tap('Ancol')
wait('Pesan OboyCar'); shot('13-car'); tap('Pesan OboyCar', exact=False); time.sleep(3)
sh(f'am force-stop {PKG}'); time.sleep(36); launch(); wait('Saldo Oboy'); tap('Aktivitas'); wait('Kota Tua ke Ancol'); wait('Sampai di tujuan'); shot('14-after-restart')
# Dark mode and a scroll performance sample.
sh('cmd uimode night yes'); time.sleep(3); tap('Beranda'); shot('15-dark')
sh(f'dumpsys gfxinfo {PKG} reset')
for _ in range(6): sh('input swipe 540 1700 540 700 250'); sh('input swipe 540 700 540 1700 250')
print('\n'.join(l for l in sh(f'dumpsys gfxinfo {PKG}').splitlines() if re.search(r'Total frames|Janky frames:|\dth percentile', l)))
alive(); crash = sh('logcat -d -b crash'); print('crash log:', crash.strip() or 'empty')
print('js errors:', [l for l in sh('logcat -d -s ReactNativeJS:E AndroidRuntime:E').splitlines() if ' E ' in l] or 'none'); assert PKG not in crash
print('SMOKE OK')

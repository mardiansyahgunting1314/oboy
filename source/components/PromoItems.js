import React, { Component } from 'react'
import { View } from 'react-native'
import PromoItemSub from './PromoItemSub'

class PromoItems extends Component {
    render() {
        return (
            <View style={{
                marginHorizontal: 18, width: '100%',
                flexWrap: 'wrap', flexDirection: 'row'
            }}>
                <PromoItemSub
                    image={{ uri: "https://www.teakpalace.com/image/cache/catalog/artikel/gambar-makanan-paling-enak-sate-kambing-1000x750h.jpg" }}
                    text="Sate Ayam"
                />


            </View>
        )
    }
}

export default PromoItems
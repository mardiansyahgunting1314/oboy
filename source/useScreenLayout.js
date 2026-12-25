import {useWindowDimensions} from 'react-native';

// twoPane: order details beside the map (tablets, and phones in landscape).
// short: too little height for a fixed footer (phones in landscape).
export const useScreenLayout = () => {
  const {width, height} = useWindowDimensions();
  return {twoPane: width >= 600, short: height < 500};
};

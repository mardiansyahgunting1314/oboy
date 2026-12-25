import React, { Component } from 'react'
import { Image, Text, View, StyleSheet } from 'react-native'

const styles = StyleSheet.create({
    mainFeatureImage: {
        height: 55,
        width: 55,
        marginTop: 15
    },
    textMainFeature: {
        textAlign: 'center',
        marginTop: 4
    }
})


class MainFeatureSub extends Component {
    render() {
        return (
            <View style={{ width: '25%', alignItems: 'center' }}>
                <Image style={styles.mainFeatureImage} source={this.props.image} />
                <Text style={styles.textMainFeature}>{this.props.title}</Text>
            </View>
        )
    }


}

export default MainFeatureSub 
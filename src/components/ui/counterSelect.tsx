import React from 'react'
import { SafeAreaView, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import { RouteType } from '../routes/RouteType'
import { AppColors } from '../../theme/colors'

type Props = RouteType<'counterSelect'>

const CountrySelect: React.FC<Props> = ({ navigation, route }) => {
    return (
        <TouchableOpacity style={styles.container}>
            <Text style={{ fontSize: 18,
                color:AppColors.ACTIVECOLOR
             }}> Türkiye </Text>
             <Image
             source={require("../../assets/icons/arrowright.png")}
             style={{
                width:20,
                height:20,
                resizeMode:"contain"
             }}
             />
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        borderTopWidth:0.2,
        borderBottomWidth:0.2,
        paddingVertical:10,
        borderColor:AppColors.BORDERCOLOR,
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center",
        marginVertical:10
    },
})

export default CountrySelect

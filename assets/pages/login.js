import { View, Image, StyleSheet, TouchableOpacity} from 'react-native';
import { StatusBar } from 'expo-status-bar'

export default function Login({navigation}){
    return(
        <View style={estilos.geral}>
            <StatusBar style='light' backgroundColor='#cd1223'/>

            <View style={estilos.header}>
                <Image style={estilos.logo} source={require('../img/logo.png')}/>
            </View>

            <View style={estilos.footer}>
                <TouchableOpacity onPress={()=> navigation.navigate('Main')}>
                    <Image style={estilos.img} source={require('../img/entrar.png')}/>
                </TouchableOpacity>
                
            </View>

        </View>
    )
}

const estilos = StyleSheet.create({
    geral:{
        flex: 1,
        backgroundColor: "#fff",
        alignItems: 'center'
    },
    logo:{
        width: 400,
        height: 400,
        marginTop: 100,
    },
    footer:{
        position: 'absolute',
        bottom: 50,
        backgroundColor: "#fff",
        padding: 10,
        borderRadius: 50
    },
    img:{
        width: 50,
        height: 50,
    }
})


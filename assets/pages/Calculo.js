import { StatusBar } from 'expo-status-bar'
import { useState } from 'react'
import { View, Image, StyleSheet, Text, TextInput, TouchableOpacity, } from 'react-native'

export default function Calculo(){

    const [gotas,setGotas] = useState('')
    const [laudo,setLaudo] = useState('')

    function calcular(){
        const gotasemdoismeses = parseFloat(gotas) * 60
        const ml = gotasemdoismeses / 25
        const frascofracionado = ml / 20
        const arendondadas = Math.ceil(frascofracionado)
        const coeficiente = (arendondadas * 20) * 60
        const dias = coeficiente / ml
        const diasFixo = dias.toFixed(0)

        setLaudo ("Receituário: "+gotas+" gotas ao dia. " +gotasemdoismeses+" gotas em 60 dias. Isso equivale à "+ml+" ml. Ou seja, estamos falando de "+frascofracionado+" frascos, nesse caso o paciente levará "+arendondadas+" frasco de medicamento, e terá suprimento para exatos "+diasFixo+" dias.")
    }

    return(
        <View style={estilos.geral}>  
            <StatusBar style='light' backgroundColor='#cd1223'/>
            <View style={estilos.header}></View>
            <View style={estilos.bloco}>
                <Image style={{width:250, height: 125}} source={require('../img/logoAzul.png')}/>
            </View> 
            <View style={estilos.grade}>
                <Text style={estilos.titulo}>Cálculo de Clonazepam 2,5ml</Text>
                <Text style={estilos.titulo}>Coloque abaixo a quantidade de gotas presente na receita.</Text>
                <View style={estilos.pesquisa}>

                    <TextInput
                    style={estilos.entrada}
                    keyboardType='numeric'
                    value={gotas}
                    onChangeText={setGotas}
                    />

                    <TouchableOpacity style={estilos.btn} onPress={calcular}>
                        <Text style={estilos.btnText}>Calcular</Text>
                    </TouchableOpacity>
                </View>
                <View style={estilos.resposta}>
                    <Text style={estilos.txtResposta}>{laudo}</Text>
                </View>
            </View>
        </View>
    )
}

const estilos = StyleSheet.create({
    geral:{
        flex: 1,
        backgroundColor: "#ffebec",
        alignItems: 'center'
    },
    header:{
        backgroundColor:"#cd1223",
        height: 150,
        width: '100%'
    },
    bloco:{
        width:'80%',
        height: 150,
        backgroundColor:"#fff",
        borderRadius: 20,
        marginTop: -75,
        alignItems: 'center',
        justifyContent:'center',
         borderWidth: 1,
        borderColor: '#cd1223'
    },
    grade:{
        alignItems:'center'
    },
    titulo:{
        margin: 15,
        fontSize: 22
    },
    pesquisa:{
        flexDirection:'row'
    },
    entrada:{
        borderWidth:1,
        borderColor: "#cd1223",
        width: 100,
        padding: 5,
        marginright:10,
        borderRadius: 10
    },
    btn:{
        width: 120,
        backgroundColor: "#cd1223",
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 30,
        borderRadius: 10
    },
    btnText:{
        color: "#fff",
        fontWeight:'bold',
        fontSize: 20
    },
    resposta:{
        width: 350,
        height: 350,
        backgroundColor:'rgba(205, 18, 35, 0.5)',
        margin:10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#cd1223'
    },
    img:{
        position:'absolute',
        bottom: 5,
        margin:10
    },
    txtResposta:{
        fontSize: 20,
        padding: 20,
        color : '#fff',
        fontWeight: 'bold'
    }
})


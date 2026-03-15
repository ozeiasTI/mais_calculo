import { StatusBar } from 'expo-status-bar'
import { useState } from 'react'
import { View, Image, StyleSheet,ScrollView, Text, TouchableOpacity} from 'react-native'

export default function Home({navigation}){

    const [materia,setMateria] = useState('')

    return(
        <View style={estilos.geral}>  
            <StatusBar style='light' backgroundColor='#cd1223'/>
            <View style={estilos.header}></View>
            <View style={estilos.bloco}>
                <Image style={{width:250, height: 125}} source={require('../img/logoAzul.png')}/>
            </View>

            <View style={estilos.scrool}>
                <ScrollView horizontal={true}>
                    <View style={estilos.blocoPequeno}>

                        <View>
                            <Image style={{width:70, height: 75, margin:10}} source={require('../img/pilulas.png')}/>
                        </View>

                        <View>
                            <Text style={estilos.TextBloco}>Clínica</Text>

                            <TouchableOpacity style={estilos.btn} onPress={()=> setMateria(
                                "O papel do farmacêutico clínico é auxiliar pacientes quanto à medicação necessária e à administração desses remédios. Grande parte desses profissionais opta por trabalhar em farmácias, orientando, também, os vendedores e a equipe do estabelecimento. Tudo isso para garantir que as pessoas que vão ao local para adquirir algum fármaco ou item tenham informações concretas, precisas e claras, sem que nenhuma dúvida fique pendente.")}>
                                <Text style={estilos.TextBloco}>Ler</Text>
                            </TouchableOpacity>
                        </View>
                        
                    </View>
                    <View style={estilos.blocoPequeno}>

                        <View>
                            <Image style={{width:70, height: 75, margin:10}} source={require('../img/sono.png')}/>
                        </View>

                        <View>
                            <Text style={estilos.TextBloco}>Saúde pública</Text>

                            <TouchableOpacity style={estilos.btn} onPress={()=> setMateria(
                                "Seguir carreira na esfera pública é certamente o sonho de muitas pessoas, devido à estabilidade e até mesmo ao prestígio que um cargo público agrega. Para o farmacêutico formado, isso não poderia ser diferente, não é mesmo? Para concretizar esse desejo, o profissional precisa acompanhar os editais dos concursos municipais e estaduais.")}>
                                <Text style={estilos.TextBloco}>Ler</Text>
                            </TouchableOpacity>
                        </View>
                        
                    </View>
                    <View style={estilos.blocoPequeno}>

                        <View>
                            <Image style={{width:70, height: 75, margin:10}} source={require('../img/placebo.png')}/>
                        </View>

                        <View>
                            <Text style={estilos.TextBloco}>Cosmetologia</Text>

                            <TouchableOpacity style={estilos.btn} onPress={()=> setMateria(
                                "A cosmetologia é uma carreira em Farmácia que sempre estará em alta, visto que, além da saúde, a preocupação com a estética e o bem-estar da pele também são aspectos que fazem parte da vida de muitos pacientes. Trata-se do segmento da ciência farmacêutica voltado à pesquisa, ao teste, à elaboração e à comercialização de produtos cosméticos.")}>
                                <Text style={estilos.TextBloco}>Ler</Text>
                            </TouchableOpacity>
                        </View>
                        
                    </View>
                    <View style={estilos.blocoPequeno}>

                        <View>
                            <Image style={{width:70, height: 75, margin:10}} source={require('../img/pericia.png')}/>
                        </View>

                        <View>
                            <Text style={estilos.TextBloco}>Perícia criminal</Text>

                            <TouchableOpacity style={estilos.btn} onPress={()=> setMateria(
                                "A área da perícia sempre atraiu a curiosidade das pessoas, uma vez que têm a ver com a investigação detalhada para a resolução de crimes. E se falarmos que também há espaço para o profissional de Farmácia nessa carreira? Isso mesmo! Entre as suas responsabilidades estão analisar as amostras coletadas pelos peritos locais na cena do crime, como sangue e demais vestígios de DNA.")}>
                                <Text style={estilos.TextBloco}>Ler</Text>
                            </TouchableOpacity>
                        </View>
                        
                    </View>
                    <View style={estilos.blocoPequeno}>

                        <View>
                            <Image style={{width:70, height: 75, margin:10}} source={require('../img/farmacia.png')}/>
                        </View>

                        <View>
                            <Text style={estilos.TextBloco}>Farmácia Industrial</Text>

                            <TouchableOpacity style={estilos.btn} onPress={()=> setMateria(
                                "Construir carreira dentro de indústrias é outro caminho bastante escolhido pelos farmacêuticos formados. Trata-se de uma profissão que também tem muita importância quanto ao bem-estar da sociedade, uma vez que lida com o controle de qualidade dos medicamentos que curam e/ou aliviam os sintomas das mais variadas doenças.")}>
                                <Text style={estilos.TextBloco}>Ler</Text>
                            </TouchableOpacity>
                        </View>
                        
                    </View>
                </ScrollView>
            </View>
            <View style={estilos.materia}>
                <Text style={estilos.txtMateria}>{materia}</Text>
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
    scrool:{
        height: 140,
        backgroundColor: "#ffebec",
        marginTop: 10,
        marginBottom: 10,
        padding: 10,
    },
    blocoPequeno:{
        width: 220,
        height: 120,
        backgroundColor: '#d8d8d8',
        marginRight: 10,
        borderRadius: 20,
        flexDirection: 'row',
        padding: 10,
        justifyContent: 'center',
        alignItems:'center',
        borderWidth: 1,
        borderColor: '#cd1223'
    },
    TextBloco:{
        fontWeight:'bold'
    },
    btn:{
        width:100,
        backgroundColor: "#21457854",
        alignItems: 'center',
        borderRadius: 10,
        padding: 10,
        marginTop: 10
    },
    materia:{
        width: '90%',
        height: 400,
        backgroundColor: "#fff",
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: '#cd1223'
    },
    txtMateria:{
        fontSize: 18
    }
})


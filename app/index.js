import { useEffect, useState } from 'react'
import { ScrollView, Text, Image, View, StyleSheet } from 'react-native'

export default function SplashScreen(){
    const apiLink = "https://fabiooliveira.cloud/api_aula/veiculos/"
    const [Carros, SetCarro] = useState([])

    useEffect(() => {
        fetch(apiLink, {
            method: 'GET',
            headers: {
                'content-type': 'application/json',
                'Authorization': 'c6a8ea3f9c1e47b2d89f0d41b7f3c2d0'
            },
        })
            .then((res) => res.json())
            .then((data) => SetCarro(data))
            .catch((err) => console.error(err));
    }, []);
    console.warn(Carros)

    return(
        <View style={Styles.BodyView}>
            <Text style={Styles.TextTitulo}>
                Lista de Veiculos
            </Text>
            
            <ScrollView contentContainerStyle={Styles.ScrollViewContent}> 
                {Carros.map((Carro) => {
                    return ( 
                        <View key={Carro.codVeiculo} style={Styles.ViewCard}>
                            <Image 
                                source={{ uri: Carro.linkFoto }}
                                style={Styles.CardImage}
                            />
                            <Text style={Styles.CardText}>
                                {Carro.modelo}
                            </Text>
                            <Text style={Styles.CardText2}>
                                Marca: {Carro.marca}<br/>
                                Ano: {Carro.anoFabricacao}
                            </Text>
                            <Text style={Styles.TextCard}>
                                R$ {Carro.valor}
                            </Text>
                        </View>
                    );
                })}
            </ScrollView>
        </View>
    )
}

const Styles = StyleSheet.create({
    BodyView: {
        flex: 1,
        backgroundColor: 'gray',
        alignItems: 'center', 
        paddingTop: 30,
    },
    TextTitulo: {
        fontSize: 35,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    ScrollViewContent: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
        paddingBottom: 50,
        width: '100%',
    },
    ViewCard: {
        width: '40%',
        minHeight: 180, 
        backgroundColor: 'white',
        borderRadius: 10,
        margin: 10,
        padding: 10,
        alignItems: 'left',
        textAlign: "left",
        boxShadow: '5px 5px 15px rgba(0, 0, 0, 0.5)'
    },
    CardImage: {
        width: '100%',
        height: 100,
        resizeMode: 'cover',
        borderRadius: 8,
        marginBottom: 5,
    },
    CardText: {
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'left',
        marginTop: 5,
    },
    CardText2: {
        fontSize: 13,
        textAlign: 'left',
        color: "gray",
        marginTop: 5
    },
    TextCard: {
        fontWeight: "bold",
        fontSize: 16,
        color: "red"
    } 
})
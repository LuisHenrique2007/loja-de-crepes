import { Link, router, useLocalSearchParams } from 'expo-router';
import {
    ScrollView,
    Text,
    View,
    TouchableOpacity,
} from "react-native";
import { Produto } from "./Produto";
import { Cart } from "./cart";

export default function compra() {
    const { descricao } = useLocalSearchParams<{ descricao: string }>();
    const { imagem } = useLocalSearchParams<{ imagem: any }>();
    const { preco } = useLocalSearchParams<{ preco: string }>(); 
    
    return (
        <ScrollView className="flex-1 bg-white">
            <View className='bg-orange-100'>
                <Link href="/" asChild>
            <TouchableOpacity className='bg-white border rounded w-[12%]'>
                <Text>
                    Voltar
                </Text>
            </TouchableOpacity>
            </Link>
            
            <Produto imagem={imagem} preco={Number(preco)} descricao={descricao} />
            </View>
            
            <TouchableOpacity className="bg-orange-500 rounded  mt-36 w-full items-center flex-1" onPress={()=>{
                router.push({pathname: "/carrinho", params: {imagem: imagem, preco:preco, descricao:descricao, comprou: Date.now().toString()}})
            }}>
                <Text className='font-bold'>
                    + Adicionar ao carrinho {Cart.length}
                </Text>
            </TouchableOpacity>
        </ScrollView>
    );
}
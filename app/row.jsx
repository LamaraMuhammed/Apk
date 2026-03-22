import { StyleSheet, Text, View } from 'react-native';
import { useEffect, useState } from 'react';
import Ripple from 'react-native-material-ripple';


const Card = ({ id, data, role, onPress }) => {
    const [quant, setQuant] = useState(0);

    useEffect(() => {
        role && setQuant(0);
    }, [role]);

    return (
        <Ripple
            style={[styles.card, { backgroundColor: quant > 0 ? '#01d601' : '#0000ff' }]}
            rippleSize={300}
            rippleDuration={900}
            rippleCentered={true}
            onPress={() => onPress({ id, data, quant, setQuant })}
        >
            <Text style={{textTransform: 'capitalize', fontWeight: 700, }}>{ data.product }</Text>
            <Text style={styles.price}>{ data.price }</Text>
            <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-evenly', width: '100%'}}>
                <Text style={{textTransform: 'capitalize', fontFamily: 'monospace'}}>{data.measurement}</Text>
                <View style={styles.quant}>
                    <Text style={{fontFamily: 'monospace'}}>{ quant }</Text>
                </View>
            </View>
        </Ripple>
    );
}

const CardRow = ({data, role, onPress}) => {
  return (
    <View style={styles.row}>
        <Card data={data.padA} role={role} onPress={onPress}/>
        <Card id='&1/2' data={data.padB} role={role} onPress={onPress}/>
        <Card data={data.padC} role={role} onPress={onPress}/>
    </View>
  )
}

export default CardRow;

const styles = StyleSheet.create({
    row: {
        flex: 1,
        minHeight: 75,
        maxHeight: 100,
        flexDirection: 'row',
        marginBlock: 5,
        gap: '.5em'
    },
    card: {
        flex: 1,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: 15,
        paddingBlock: 10,
    },
    quant: {
        backgroundColor: 'rgba(255, 255, 255, 0.45)',
        width: 25,
        height: 25,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
    },
})
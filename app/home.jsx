import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import PadStack from './padStack';
import Helpers from './helpers';
import Result from './result';

const HomeScreen = () => {
    const [result, setResult] = useState(0);
    const [prevQuant, setPrevQuant] = useState(0);
    const [interactivePad, setInteractivePad] = useState('');
    const [role, setRole] = useState(0);
    
    const handlePadPress = (props) => {
        if (props.data) calc(props);
    }
    
    const calc = (props) => {
        setInteractivePad(props);

        if (!props.id) {
            setResult(() => props.data.price + result || 1);
            setPrevQuant(props.quant);
            return props.setQuant((count) => count + 1);
            
        } else if (props.id && props.quant < 2) {
            setResult(() => props.data.price + result || 1);
            setPrevQuant(props.quant);
            return props.setQuant((count) => count + 1);
        } 
    }
    
    const cancel = {
        deleteCurrent: function () {
            const stop = (e) => {if (e <= 0) setInteractivePad('');}
            if (interactivePad) {
                // this will try to stop the decrement, if the calculated pad is not one
                // to prevent current pad from negative decrement
                // prevQuant === 0 then stop;
                stop(prevQuant);
                setPrevQuant((e) => e - 1);
                interactivePad.setQuant((e) => e - 1);
                
                // result === 0 then stop;
                const new_result = result - interactivePad.data.price;
                stop(new_result);
                setResult(new_result);
            }
        },
        deleteCurrentSpecific: function () {
            if (interactivePad) {
                const total = interactivePad.data.price * (prevQuant + 1);
                interactivePad.setQuant(0);
                setResult(result - total);
                setInteractivePad('');
            }
            
        },
        deleteAll: function () {
            if (result) {
                role > 1 ? setRole((r) => r - 1) : setRole((r) => r + 1);
                setResult(0);
                setInteractivePad('');
            }
        },
    }

    const log = (...e) => console.log(e);

    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
                
            <View style={styles.folder1}>
                <View style={styles.pad_section}>
                    <PadStack role={ role } onPress={ handlePadPress } />
                </View>
                <View style={styles.helpers}>
                    <Helpers cancel={cancel} />
                </View>
            </View>
                
            <View style={styles.folder2}>
                <Result result={result} info={{selection: 21, content: 5}} />
            </View>
                
        </View>
      </SafeAreaView>
  )
}

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    wrapper: {
        display: 'flex',
        position: 'absolute',
        width: '100%',
        height: '100%',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
    },
    folder1: {
        flexDirection: 'row',
        position: 'relative',
        width: '100%',
        flex: 1,
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        backgroundColor: '#eee',
    },
    folder2: {
        position: 'relative',
        width: '100%',
        height: 125,
        backgroundColor: '#eee',
        paddingLeft: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    pad_section: {
        flex: 1,
        flexDirection: 'column',
        paddingLeft: 10,
        paddingRight: 5,
    },
    helpers: {
        height: '100%',
        backgroundColor: 'rgb(255, 255, 255)',
        paddingBlock: 10,
        paddingInline: 5,
        minWidth: 50,
        maxWidth: 80,
    }
})
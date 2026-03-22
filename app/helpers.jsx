import { StyleSheet, Text, View } from 'react-native';
import Ripple from 'react-native-material-ripple';
import { Ionicons, Feather } from '@expo/vector-icons';

const Helpers = ({cancel}) => {
  return (
      <View style={styles.view}>
        <Ripple
            style={styles.pad}
            rippleSize={300}
            rippleDuration={700}
            rippleCentered={true}
        >
            <View style={styles.pad}>
                <Text style={styles.text}>3</Text>
            </View>
        </Ripple>
        <Ripple
            style={styles.pad}
            rippleSize={300}
            rippleDuration={700}
            rippleCentered={true}
        >
            <View style={styles.pad}>
                <Text style={styles.text}>5</Text>
            </View>
        </Ripple>
        <Ripple
            style={styles.pad}
            rippleSize={300}
            rippleDuration={700}
            rippleCentered={true}
        >
            <View style={styles.pad}>
                <Text style={styles.text}>10</Text>
            </View>
        </Ripple>
        
        {/* GUIDERS PADS / CANCELERS */}
        <Ripple
            onPress={cancel.deleteCurrent}
            style={[styles.guiders, {maxHeight: 70, marginTop: '25%'}]}
            rippleSize={300}
            rippleDuration={700}
            rippleCentered={true}
        >
            <View style={[styles.guiders, {backgroundColor: 'rgba(1, 1, 1, 0.27)'}]}>
                <Ionicons name="delete-left" size={24} color="#fff" />
            </View>
        </Ripple>
        <Ripple
            onPress={cancel.deleteCurrentSpecific}
            style={styles.guiders}
            rippleSize={300}
            rippleDuration={700}
            rippleCentered={true}
        >
              <View style={[styles.guiders, { backgroundColor: 'rgba(1, 1, 1, 0.27)' }]}>
                <Feather name='delete' size={25} color="rgb(20, 3, 173)" />
            </View>
        </Ripple>
        <Ripple
            onPress={cancel.deleteAll}
            style={styles.guiders}
            rippleSize={300}
            rippleDuration={700}
            rippleCentered={true}
        >
            <View style={[styles.guiders, {backgroundColor: 'red'}]}>
                <Text style={{color: '#fff', fontWeight: 900, fontSize: 25, fontFamily: 'monospace'}}>C</Text>
            </View>
        </Ripple>
    </View>
  )
}

export default Helpers;

const styles = StyleSheet.create({
    view: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
        overflow: 'hidden',
        gap: '.5em',
    },
    pad: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgb(65, 123, 164)',
        width: 50,
        flex: 1,
        borderRadius: 15,
        overflow: 'hidden',
    },
    guiders: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 50,
        maxHeight: 65,
        flex: 1,
        borderRadius: 15,
        overflow: 'hidden',
    },
    text: {
        fontSize: 20,
        fontFamily: 'math',
        color: '#eff', 
    },
})
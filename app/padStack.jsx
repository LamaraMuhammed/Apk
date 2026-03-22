import { StyleSheet, View } from 'react-native';

import CardRow from './row';


const padA = {
  'product': 'book', 
  'price': 10000,
  'measurement': 'dozen',
}

const padB = {
  'product': 'Book', 
  'price': 5000,
  'measurement': 'half',
}

const padC = {
  'product': 'Book', 
  'price': 1000,
  'measurement': 'packet',
}



const PadStack = ({role, onPress}) => {
  return (
    <View>
      <CardRow data={{padA, padB, padC}} role={role} onPress={onPress} />
      <CardRow data={{padA, padB, padC}} role={role} onPress={onPress} />
      <CardRow data={{padA, padB, padC}} role={role} onPress={onPress} />
      <CardRow data={{padA, padB, padC}} role={role} onPress={onPress} />
      <CardRow data={{padA, padB, padC}} role={role} onPress={onPress} />
      <CardRow data={{padA, padB, padC}} role={role} onPress={onPress} />
      <CardRow data={{padA, padB, padC}} role={role} onPress={onPress} />
      <CardRow data={{padA, padB, padC}} role={role} onPress={onPress} />
      <CardRow data={{padA, padB, padC}} role={role} onPress={onPress} />
    </View>
  )
}

export default PadStack;

const styles = StyleSheet.create({})
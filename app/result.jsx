import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Result = ({ result, info }) => {
    return (
        <View style={styles.container}>
            <View style={styles.result_folder}>
                <View style={styles.info}>
                    <Text style={styles.info_txt}>Selected Items:</Text>
                    <Text style={styles.info_txt}>{ info.selection }</Text>
                </View>
                <View style={styles.result_area}>
                    <Text style={styles.result_text}>{ result }</Text>
                </View>
            </View>
            <View style={styles.options}></View>
        </View>
    )
}

export default Result;

const styles = StyleSheet.create({
    container: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '.5em',
    },
    result_folder: {
        backgroundColor: 'blue',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: 10,
        height: 114,
        paddingBlock: 5,
        paddingInline: 15,
    },
    result_area: {
        backgroundColor: 'rgba(255, 255, 255, 0.83)',
        flex: 1,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        marginBlock: 5,
        borderRadius: 10,
    },
    result_text: {
        letterSpacing: 2,
        fontSize: 20,
        fontWeight: 900,
        fontFamily: 'FontAwesome6Free-Solid',
    },
    options: {
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        width: 60,
        height: 125,
    },
    info: {
        flexDirection: 'row',
        width: '100%',
        alignItems: 'center',
        gap: '.5em',
        padding: 2,
    },
    info_txt: {
        fontWeight: 700,
        fontFamily: 'monospace',
        color: 'rgb(255, 255, 255)',
    },
})
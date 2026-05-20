import React from "react";
import { StyleSheet, View, Text, TouchableOpacity, Modal } from "react-native";

const StatusModal = ({ visible, onRetry, onLater }) => {
    return (
        <Modal visible={visible} transparent animationType="fade">
            <View></View>
        </Modal>
    )
}
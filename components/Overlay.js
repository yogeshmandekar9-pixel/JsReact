import { StyleSheet, View, Modal, ActivityIndicator } from 'react-native';

function Overlay({ loading}) {
  return (
          <Modal
                  transparent={true}
                  animationType={'none'}
                  visible={loading}
                  style={{ zIndex: 1100 }}
                  onRequestClose={() => { }}>
                  <View style={styles.modalBackground}>
                    <View style={styles.activityIndicatorWrapper}>
                        <ActivityIndicator size="large" animating={loading} color="black" />
                    </View>
                  </View>
            </Modal>
  );
}

export default Overlay;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-around',
    backgroundColor: '#rgba(0, 0, 0, 0.5)',
    zIndex: 1000
  },
  activityIndicatorWrapper: {
    backgroundColor: '#FFFFFF',
    height: 100,
    width: 100,
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around'
  }
});

import { Image, Modal, StyleSheet, TouchableOpacity, View } from "react-native";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "../utils/ResponsiveScreen";
import { colors } from "../utils/theme";
import Loader from "./Loader";
import commonStyle from '../styles/commonStyles'
import imagePath from "../utils/imagePath";
import { printLog } from "../utils/utility";
import { useRef } from "react";
import Video from './CompatVideo';

const ImageViewerDialogue = ({ isVisible, onClose, imageURL}) => {
    const videoRef = useRef(null);

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={isVisible}
            onRequestClose={onClose}
        >
            <View style={styles.modalContainer}>
                <View style={[styles.bottomSheet, commonStyle.shadowStyle]}>
                    
                    {
                        imageURL.includes('.mp4') ?
                        <Video
                            source={{uri: imageURL}}
                            ref={videoRef}        
                            onError={() => {
                                printLog("Error Loading Video!!!!")
                            }}
                            style={styles.closeImageStyle}
                            resizeMode="contain"
                        />
                        :
                        <Image 
                            source={{uri : imageURL}}
                            style={styles.closeImageStyle}
                            resizeMode="contain"
                        />
                    }
                    
                    <TouchableOpacity style = {styles.imageContainerStyle} onPress={() => onClose()}>
                        <Image 
                            source={imagePath.ic_close_round} 
                            style={styles.contentImageStyle}
                        />
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    bottomSheet: {
        height : hp(50),
        marginHorizontal : wp(5),
        borderRadius: 5,
        backgroundColor : colors.color_white
    },
    closeImageStyle : {
        flex : 1, 
        borderRadius: 5, 
        backgroundColor : colors.whiteColor
    },
    imageContainerStyle : {
        position : "absolute", 
        top : -10, 
        right : -10
    },
    contentImageStyle : {
        height : hp(4), 
        width : hp(4), 
        tintColor : colors.blackColor, 
    }

})

export default ImageViewerDialogue;

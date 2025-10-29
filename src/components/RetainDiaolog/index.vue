<template>
    <u-popup :show="showFlag" mode="center" bgColor="transparent" :round="20" @close="close">
        <view class="popup_box">
            <image class="img" src="/static/images/giveUpTitle.png"></image>
            <view class="popup_content"></view>            
            <view class="popup_btn" @click="handleEvent">
                立即兑换
            </view>
            <view class="giveup_btn" @click="handleExit">
                暂时放弃
            </view>
            <view class="close_btn"><u-icon color="#999999" size="30" name="close-circle" @click="close"></u-icon></view>
        </view>
    </u-popup>
</template>

<script>
export default {
    data() {
        return {
            showFlag: false,
            
        }
    },
    components: {
    },
    watch: {
        show(value) {
            this.showFlag = value;
        },
    },
    computed: {
    },
    props: {
        show: {
            type: Boolean,
            default: false
        },
    },

    methods: {
        close() {
            this.$emit('close');
        },
        handleEvent() {
            this.$emit('event');
        },
        handleExit() {
            console.log('999');
            
            this.$emit('exit');
        },
    }
}
</script>

<style lang="scss" scoped>
// 搜索框样式
.popup_box {
    width: 100%;
    z-index: 999; // 确保在其他内容之上
    box-sizing: border-box;
    background: transparent;
    position: relative;
    margin: 0 auto;
    .img{
        width: 478rpx;
        height: 52rpx;
        position: absolute;
        top: 5px;
        left: 50%;
        transform: translateX(-49%);
    }
    .popup_content{
        width: 744rpx;
        height: 770rpx;
        background-image: url('/static//images/payReturnBg.png');
    background-size: cover;
    background-repeat: no-repeat;
    }
    .popup_btn {
        text-align: center;
        font-weight: bold;
        font-size: 45rpx;
        color: #ffdaae;
        border-radius: 40rpx;
        position: absolute;
        bottom: 155rpx;
        left: 50%;
        transform: translateX(-45%);
        z-index: 999;
    }
    .giveup_btn{
        text-align: center;
        font-size: 30rpx;
        color: #71471C;
        position: absolute;
        bottom: 65rpx;
        left: 50%;
        transform: translateX(-40%);
        z-index: 999;
    }
    .close_btn{
        width: 56rpx;
        height: 56rpx;
        position: absolute;
        bottom: -85rpx;
        left: 50%;
        transform: translateX(-45%);
        z-index: 999;
    }
}
</style>
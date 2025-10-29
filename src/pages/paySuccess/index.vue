<template>
    <view class="success_box flex flex-direction align-center">
        <image src="/static/images/successIcon.png"></image>
        <view class="success_text">
            支付成功
        </view>
        <view class="price">
            <text>¥</text>
            239.00
        </view>
        <view class="pay_btn btn" @click="handleEvent">
            支付成功
        </view>
        <view class="pay_back btn" @click="handleEvent">
            返回
        </view>
    </view>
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
        handleEvent() {
            this.$tab.switchTab(`/pages/order/index`)
        },
    }
}
</script>

<style lang="scss" scoped>
.success_box {
    width: 100%;
    height: 100vh;
    z-index: 999; // 确保在其他内容之上
    box-sizing: border-box;
    padding: 100rpx 0;
    background-color: #fff;

    image {
        width: 111rpx;
        height: 111rpx;
    }

    .success_text {
        font-size: 40rpx;
        color: #333333;
        margin-top: 54rpx;
    }

    .price {
        font-weight: bold;
        font-size: 77rpx;
        color: #000000;
        margin-top: 49rpx;

        text {
            font-size: 48rpx;
        }
    }

    .btn {
        width: 376rpx;
        height: 86rpx;
        line-height: 86rpx;
        text-align: center;
        font-size: 38rpx;
    }

    .pay_btn {
        margin-top: 120rpx;
        color: #fff;
        border-radius: 50rpx;
        z-index: 999;
        background-image: linear-gradient(to right, #fd9404 10%, #ff0000);
    }

    .pay_back {
        margin-top: 31rpx;
        color: #d1d1d1;
        border-radius: 50rpx;
        z-index: 999;
        background: #fff;
        border: 1px solid #d1d1d1;
    }

}
</style>
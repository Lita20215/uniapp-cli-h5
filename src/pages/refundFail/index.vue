<template>
    <view class="success_box flex flex-direction align-center">
        <image src="/static/images/refundIcon2.png"></image>
        <view class="success_text" @click="handleExit">
            退款失败
        </view>
        <view class="goods-item flex align-center">
            <image class="goods-img" src=""></image>
            <view class="goods-info ">
                <view class="goods-left">
                    <text class="title">打算结婚的撒娇的卡的教科</text>
                    <view class="num">白色<text class="count">x1</text></view>
                </view>
                <view class="goods-point">
                    <view class=" pointtext"><text>¥</text><text>239.00元</text></view>
                </view>
            </view>
        </view>
        <!-- 订单信息 -->
        <view class="goods-box order-box">
            <view class="order-item flex justify-between">
                <view class="label">订单编号</view>
                <view class="value price flex align-center">
                    <text>¥</text>
                    239.00
                </view>
            </view>
            <view class="order-item flex justify-between">
                <view class="label">退款方式</view>
                <view class="value">73489182348555</view>
            </view>
            <view class="order-item flex justify-between">
                <view class="label">退款原因</view>
                <view class="value">73489182348555</view>
            </view>
            <view class="order-item flex justify-between">
                <view class="label">退款编号</view>
                <view class="value">73489182348555</view>
            </view>
            <view class="order-item flex justify-between">
                <view class="label">申请时间</view>
                <view class="value">73489182348555</view>
            </view>
            <view class="order-item flex justify-between">
                <view class="label">退款说明</view>
                <view class="value">73489182348555</view>
            </view>
            <view class="order-item flex justify-between">
                <view class="label">拒绝原因</view>
                <view class="value">/</view>
            </view>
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
.success_box {
    width: 100%;
    height: 100vh;
    z-index: 999; // 确保在其他内容之上
    box-sizing: border-box;
    padding: 100rpx 20rpx;

    image {
        width: 129rpx;
        height: 129rpx;
    }

    .success_text {
        font-size: 38rpx;
        color: #333333;
        margin-top: 54rpx;
    }

    .goods-item {
        width: 100%;
        display: flex;
        // padding-bottom: 20rpx;
        background: #fff;
        border-radius: 30rpx;
        margin-top: 53rpx;
        padding: 26rpx 21rpx;

        .goods-img {
            width: 154rpx;
            height: 154rpx;
            background: #ccc;
            border-radius: 20rpx;
            margin-right: 20rpx;
        }

        .goods-info {
            height: 100%;
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;

            .goods-left {
                width: 100%;

                .title {
                    font-size: 30rpx;
                    color: #333333;
                }

                .num {
                    font-size: 26rpx;
                    color: #9B9B9B;
                    margin-top: 5px;

                    text {
                        margin-left: 5px;
                    }
                }
            }

            .goods-point {
                .pointtext {
                    font-weight: bold;
                    font-size: 35rpx;
                    color: #FF4143;

                    text:nth-child(1) {
                        font-size: 24rpx;
                        font-weight: normal;
                    }

                    text:nth-child(2) {
                        font-size: 24rpx;
                        font-weight: normal;
                    }
                }

                text.count {
                    font-size: 20rpx;
                    color: #9B9B9B;
                }
            }
        }
    }

    .order-box {
        width: 100%;
        margin-top: 20rpx;
        background-color: #fff;
        padding: 26rpx 21rpx;
        border-radius: 20rpx;

        .order-img {
            width: 50rpx;
            height: 24rpx;
        }

        .order-item {
            font-size: 28rpx;
            color: #444444;
            margin-top: 40rpx;

            .label {
                font-size: 28rpx;
                color: #444444;
            }

            .value {
                font-size: 28rpx;
                color: #444444;
            }

            .price {
                font-weight: bold;
                font-size: 36rpx;
                color: #000000;

                text {
                    font-size: 21rpx;
                }
            }


        }
    }

}
</style>
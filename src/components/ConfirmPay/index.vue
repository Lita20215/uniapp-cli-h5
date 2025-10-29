<template>
    <u-popup :show="showFlag" :round="20" @close="close">
        <view class="popup_box">
            <view class="popup_title_box flex align-center justify-between">
                <view class="title_box flex align-center justify-center">
                    确认付款
                </view>
                <view class="closeIcon">
                    <u-icon size="18" color="#333333" name="close" @click="close"></u-icon>
                </view>
            </view>
            <view class="confirm_payinfo">
                <view class="info">
                    <view class="price"><text>¥</text>{{ payinfo.amount }}</view>
                    <view class="title_label flex">
                        <view class="label">订单信息</view>
                        <view class="title">{{ payinfo.goodName }}</view>
                    </view>
                </view>
                <view class="pay_label">
                    支付方式
                </view>
                <view class="pay-down flex justify-between align-center">
                    <view class="pay-img flex align-center">
                        <image src="/static/images/alipay.png"></image>
                        <view class="price-middle">
                            <view class="title">支付宝支付</view>
                            <view>支持花呗分期，安全方便</view>
                        </view>
                    </view>
                    <view class="duigou-img">
                        <image src="/static/images/duigouIcon.png"></image>
                    </view>
                </view>
            </view>
            <u-button :disabled="disabled" class="popup_btn" @click="confirm">
                确认支付
            </u-button>
        </view>
    </u-popup>
</template>

<script>
import { debounce } from '@/utils/common.js';
import GoodTag from "../GoodTag/index.vue";
export default {
    data() {
        return {
            disabled: false,
            showFlag: false,
            selIdx: 0,
            number: 0,
            tabs: [{
                id: '0',
                name: '红色'
            },
            {
                id: '0',
                name: '黄色'
            }, {
                id: '0',
                name: '黄色'
            }],
        }
    },
    components: {
        GoodTag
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
        payinfo: {
            type: Object,
            default: () => {
                return {}
            }
        },
    },

    methods: {
        close() {
            this.$emit('close');
        },
        showMoreTag() {
            this.$emit('showMoreTag');
        },
        confirm: debounce(function () {
            uni.showToast({
                title: '提交订单中...',
                icon: 'none'
            });
            this.$emit('confirm');
        }, 1000, true)
    },

}
</script>

<style lang="scss" scoped>
.popup_box {
    width: 100%;
    z-index: 999; // 确保在其他内容之上
    box-sizing: border-box;
    padding: 27rpx 30rpx;
    border-radius: 30rpx;

    .line {
        width: 110%;
        height: 14rpx;
        margin-left: -30rpx;
        background: #F4F4F4;
    }

    .popup_title_box {
        width: 100%;
        font-weight: bolder;
        font-size: 30rpx;
        margin-bottom: 38rpx;
        color: #0A0A0A;

        .title_box {
            width: 100%;
        }


    }

    .confirm_payinfo {
        .info {

            .price {
                font-size: 53rpx;
                text-align: center;
                font-weight: bold;
                color: #000000;
                margin-top: 68rpx;
                margin-bottom: 78rpx;

                text {
                    text-align: center;
                    font-size: 33rpx;

                }
            }

            .title_label {
                width: 100%;
                font-size: 28rpx;
                color: #000000;

                .label {
                    width: 150rpx;
                    color: #999999;
                }

                .title {
                    flex: 1;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
            }
        }

        .pay_label {
            margin-top: 78rpx;
            font-weight: bold;
        }

        .pay-down {
            height: 192rpx;
            padding: 30rpx;
            background: #F5F5F5;
            border-radius: 20rpx;
            box-sizing: border-box;
            margin-top: 29rpx;

            .pay-img {
                image {
                    width: 47rpx;
                    height: 47rpx;
                }

                .price-middle {
                    margin-left: 15rpx;

                    view:nth-child(1) {
                        font-weight: bolder;
                        font-size: 30rpx;
                        color: #333333;
                    }

                    view:nth-child(2) {
                        font-size: 26rpx;
                        color: #999999;
                        margin-top: 19rpx;
                    }
                }
            }

            .duigou-img {
                width: 40rpx;
                height: 40rpx;

                image {
                    width: 40rpx;
                    height: 40rpx;
                }
            }
        }
    }

    .popup_btn {
        width: 100%;
        height: 80rpx;
        line-height: 80rpx;
        text-align: center;
        font-weight: bold;
        font-size: 35rpx;
        color: #FFFFFF;
        border-radius: 40rpx;
        margin-top: 256rpx;
        background-image: linear-gradient(to right, #f85a1b 20%, #ff0000);
    }
}
</style>
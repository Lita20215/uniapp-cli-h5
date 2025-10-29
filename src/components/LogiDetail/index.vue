<template>
    <u-popup :show="showFlag" :round="20" @close="close">
        <view class="popup_box">
            <view class="popup_title_box flex align-center justify-between">
                <view class="title_box flex align-center justify-center">
                    <view class="popup_title">物流信息</view>
                </view>
                <view class="closeIcon">
                    <u-icon size="18" color="#333333" name="close" @click="close"></u-icon>
                </view>
            </view>
            <!-- 快递 -->
            <view class="address_box flex justity-bettween">
                <view class="listItem flex">
                    <view class="image">
                    </view>
                    <view class="itemText flex align-center">
                        <view class="info">极速递运</view>
                        <view class="addr">JT10234891823480</view>
                    </view>
                    <text class="copy" @click="handleCopy">复制</text>
                </view>
            </view>
            <!-- 物流详情 -->
            <view class="logi_info_box" v-show="false">
                <u-steps direction="column" activeColor="#FF6500" :current="currentDot">
                    <u-steps-item title="" desc="10:30">
                        <text class="slot-icon" slot="icon">
                            <image src="/static/images/shouhuo.png"></image>
                        </text>
                        <text class="slot-title" slot="title">2025-03-12 11 12:16</text>
                        <text class="slot-desc" slot="desc">收货地址：北京北京市海淀区 花园路街道 学院路37
                            号西北门 139****2990</text>
                    </u-steps-item>
                    <u-steps-item title="运输中122" desc="10:35">
                        <text class="slot-icon" slot="icon">
                            <image src="/static/images/yunshu.png"></image>
                        </text>

                        <text class="slot-title" slot="title">2025-03-12 11 12:16</text>
                        <text class="slot-desc" slot="desc">北京北京市海淀区 花园路街道 学院路37号</text>
                    </u-steps-item>
                    <u-steps-item title="已揽件 2025-03-12 11 12:16" desc="11:40">
                        <text class="slot-icon" slot="icon">
                            <image src="/static/images/yunshu.png"></image>
                        </text>
                        <text class="slot-title" slot="title">2025-03-12 11 12:16</text>
                        <text class="slot-desc" slot="desc">北京北京市海淀区 花园路街道 学院路37号</text>
                    </u-steps-item>
                    <u-steps-item title="已发货 2025-03-12 11 12:16" desc="11:40">
                        <text class="slot-icon" slot="icon">
                            <image src="/static/images/yunshu.png"></image>
                        </text>
                        <text class="slot-title" slot="title">2025-03-12 11 12:16</text>
                        <text class="slot-desc" slot="desc">北京北京市海淀区 花园路街道 学院路37号</text>
                    </u-steps-item>
                    <u-steps-item title="已下单 2025-03-12 11 12:16" desc="11:40">
                        <text class="slot-icon" slot="icon">
                            <image src="/static/images/xiadan.png"></image>
                        </text>
                        <text class="slot-title" slot="title">2025-03-12 11 12:16</text>
                        <text class="slot-desc" slot="desc">北京北京市海淀区 花园路街道 学院路37号</text>
                    </u-steps-item>
                </u-steps>
            </view>
            <!-- 暂无物流信息 -->
            <view class="no_logi_info_box flex flex-direction align-center" v-show="false">
                <image src="/static/images/no_logi.png"></image>
                <view class="no_logi_info">暂无物流信息</view>
            </view>
        </view>
    </u-popup>
</template>

<script>
import GoodTag from "../GoodTag/index.vue";
export default {
    data() {
        return {
            showFlag: false,
            selIdx: 0,
            number: 0,
            currentDot: 1,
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
    },

    methods: {
        numberChange(val) {

        },
        // 展开标签
        openTag() {

        },
        close() {
            this.$emit('close');
        },
        showMoreTag() {
            this.$emit('showMoreTag');
        },
        // 复制物流单号
        handleCopy() {
            uni.setClipboardData({
                data: 'JT10234891823480',
                success: () => {
                    uni.showToast({
                        title: '快递单号已复制',
                        icon: 'none'
                    });
                }
            });
        },
    }
}
</script>

<style lang="scss" scoped>
// 搜索框样式
.popup_box {
    width: 100%;
    min-height: 500rpx;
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

    .address_box {
        width: 100%;
        padding: 17rpx 0;
        margin-bottom: 20rpx;

        .image {
            width: 48rpx;
            height: 40rpx;
            border-radius: 50%;
            background: #F4F4F4;
            box-sizing: border-box;
        }

        .listItem {
            width: 100%;
            background-color: #FFFFFF;
            display: flex;
            align-items: center;
            border-radius: 20rpx;

            .itemText {
                width: 100%;
                margin-left: 19rpx;
                font-size: 26rpx;
                color: #444444;

                .info {
                    font-weight: 400;
                    font-size: 26rpx;
                    color: #333333;
                }

                .addr {
                    font-weight: 400;
                    font-size: 26rpx;
                    color: #333333;
                    margin-left: 5px;
                }


            }

            .copy {
                width: 60rpx;
                font-size: 24rpx;
                color: #999999;
            }
        }
    }

    .down_box {
        background-color: #fff;
    }

    .popup_title_box {
        width: 100%;
        font-weight: bolder;
        font-size: 30rpx;
        margin-bottom: 38rpx;

        .title_box {
            width: 100%;
        }

        .popup_title {
            color: #0A0A0A;
            margin-right: 10rpx;
        }


    }

    .logi_info_box {
        font-size: 24rpx;
        color: #8E8E8E;

        .slot-icon {
            width: 46rpx;
            height: 38rpx;

            image {
                width: 100%;
                height: 100%;
            }
        }

        .slot-title {}

        .slot-desc {
            font-size: 24rpx;
            color: #898989;
        }
    }

    .no_logi_info_box {
        font-size: 26rpx;
        color: #999999;
        text-align: center;
        padding: 160rpx 0;

        image {
            width: 427rpx;
            height: 226rpx;
            margin-bottom: 44rpx;
        }
    }
}
</style>
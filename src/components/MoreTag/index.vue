<template>
    <u-popup :show="showFlag" :closeable="true" :round="20" @close="closeTag">
        <view class="popup_box">
            <view class="popup_title_box flex align-center justify-between">
                <view class="title_box flex align-center justify-center">
                    <view class="popup_title">服务说明</view>
                </view>
                <view class="closeIcon">
                    <u-icon size="18" color="#333333" name="close" @click="closeTag"></u-icon>
                </view>
            </view>
            <view class="popup_info_box">
                <view class="tagItem flex" v-for="(item, index) in tagList" :key="index">
                    <view class="image">
                        <image :src="item.url"></image>
                    </view>
                    <view class="itemText">
                        <view class="title">{{item.name}}</view>
                        <view class="point">{{item.desc}}</view>
                    </view>
                </view>
            </view>
        </view>
    </u-popup>
</template>

<script>
export default {
    data() {
        return {
            showFlag: false,
            tagList: [{
                url: '/static/images/tags/tagIcon1.png',
                name: '自营保障',
                desc: '平台担保商品质量，最高可全额赔付'
            }, {
                url: '/static/images/tags/tagIcon2.png',
                name: '假一赔三',
                desc: '若商品非官方正品，平台承诺假一赔三'
            }, {
                url: '/static/images/tags/tagIcon3.png',
                name: '七天退换',
                desc: '平台承诺七天无理由退换货'
            }, {
                url: '/static/images/tags/tagIcon1.png',
                name: '全国包邮',
                desc: '新疆、西藏等偏远地区除外'
            }]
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
        numberChange(val) {

        },
        // 展开标签
        openTag() {

        },
        closeTag() {
            this.$emit('close');
        },
    }
}
</script>

<style lang="scss" scoped>
.popup_box {
    width: 100%;
    z-index: 999; // 确保在其他内容之上
    box-sizing: border-box;
    background-color: #fff;

    border-radius: 30rpx;

    .popup_title_box {
        width: 100%;
        font-weight: bolder;
        font-size: 30rpx;
        padding: 27rpx 30rpx;
        border-radius: 30rpx 30rpx 0 0;
        background: linear-gradient(180deg, #FAEFE5, #ffffff);

        .title_box {
            width: 100%;
        }

        .popup_title {
            color: #0A0A0A;
            margin-right: 10rpx;
        }
    }

    .popup_info_box {
        margin-top: 20rpx;
        padding: 20px 38rpx;

        .tagItem {
            width: 100%;
            height: 70rpx;
            background-color: #FFFFFF;
            display: flex;
            align-items: flex-start;
            border-radius: 20rpx;
            margin-bottom: 70rpx;

            .image {
                width: 28rpx;
                height: 34rpx;
                border-radius: 15rpx;
                background-color: #f5f5f5;
                margin-top: 4px;

                image {
                    width: 100%;
                    height: 100%;
                    border-radius: 15rpx;
                }
            }

            .itemText {
                flex: 1;
                height: 34rpx;
                margin-left: 19rpx;
                display: flex;
                flex-direction: column;
                justify-content: space-between;

                .title {
                    font-weight: bold;
                    font-size: 31rpx;
                    color: #333333;
                    margin-bottom: 12rpx;
                }

                .point {
                    font-weight: 500;
                    font-size: 26rpx;
                    color: #7E818A;
                }

            }
        }
    }
}
</style>
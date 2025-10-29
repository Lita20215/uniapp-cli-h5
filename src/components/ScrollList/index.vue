<template>
    <view class="list-box">
        <u-list-item class="listItem" v-for="(item, index) in list" :key="index">
            <view class="image" @click="goToDetail(item)">
                <image :src="item.goodsCover"></image>
                <view class="overStyle" v-if="item.stock === 0">
                    <image class="overImage" src="/static/images/over.png"></image>
                </view>
            </view>
            <view class="textBox" @click="goToDetail(item)">
                <view class="name">
                    {{ item.goodsName }}
                </view>
                <view class="description">
                    {{ formatChildValue(item.attrFormat) }}
                </view>
                <view class="point">
                    {{ formatPoint(item.exchangeInfo) }}积分
                </view>
                <view class="price flex">
                    <view class="pre">原价￥{{ formatPrice(item.skus) }}</view>
                    <view class="now flex">
                        <image src="/static/images/hotIcon.png"></image>
                        <view class="text">已兑换{{ formatNumber(item.saleNum) }}</view>
                    </view>
                </view>
                <view class="btns">
                    立即兑换
                </view>
            </view>
        </u-list-item>
    </view>
</template>
<script>
import {
    formatPoint,
    formatChildValue,
    formatPrice,
    formatNumber,
} from '@/utils/formatValue'
export default {
    data() {
        return {
            formatPoint,
            formatChildValue,
            formatPrice,
            formatNumber,
        }
    },
    computed: {
    },
    props: {
        list: {
            type: [Array],
            default: []
        },
    },
    onShow() {
        console.log(this.list, 'this.list');
    },
    methods: {
        goToDetail(item) {
            // 检查库存是否大于0
            if (!item.stock || item.stock <= 0) {
                uni.showToast({
                    title: '该商品已兑完，请选择其他商品兑换',
                    icon: 'none'
                });
                return;
            }
            this.$emit('goToDetail', item);
        },
    }
}
</script>

<style lang="scss" scoped>
.list-box {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;

    .listItem {
        width: 49%;
        border: 1px solid #EBEBEB;
        background-color: #fff;
        margin-bottom: 20rpx;
        border-radius: 20rpx;

        .image {
            width: 100%;
            height: 350rpx;
            border-radius: 15rpx 15rpx 0 0;
            background-color: #737373;
            position: relative;

            image {
                width: 100%;
                height: 100%;
                border-radius: 15rpx 15rpx 0 0;
            }

            .overStyle {
                width: 100%;
                height: 350rpx;
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                text-align: center;
                background-color: rgba($color: #000000, $alpha: 0.5);

                .overImage {
                    width: 239rpx;
                    height: 208rpx;
                    margin-top: 40px;
                }
            }

        }

        .textBox {
            width: 100%;
            padding: 20rpx;

            .name {
                font-family: PingFang SC;
                font-weight: bold;
                font-size: 26rpx;
                color: #28292B;
                margin: 10px 0;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
            }

            .description {
                height: 17px;
                font-family: PingFang SC;
                font-weight: 300;
                font-size: 22rpx;
                color: #737373;
                margin: 10px 0;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
            }

            .point {
                font-weight: 500;
                font-size: 33rpx;
                color: #FF2425;
                margin: 10px 0;
            }

            .price {
                width: 100%;
                display: flex;
                display: flex;
                justify-content: space-between;
                margin: 10px 0;

                .pre {
                    width: 40%;
                    color: #737373;
                    line-height: 29rpx;
                    font-size: 20rpx;
                    color: #737373;
                    text-decoration: line-through; // 添加删除线
                }

                .now {
                    width: 50%;
                    height: 38rpx;
                    line-height: 38rpx;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    // width: 158px;
                    background: #F9E6E8;
                    border-radius: 10px;

                    image {
                        width: 18rpx;
                        height: 20rpx;
                    }

                    .text {
                        font-size: 19rpx;
                        color: #FF2425;
                        padding: 0 5px;
                    }
                }
            }

            .btns {
                width: 100%;
                height: 61rpx;
                line-height: 61rpx;
                color: #fff;
                border-radius: 30rpx;
                text-align: center;
                background-image: linear-gradient(45deg, #ff0000, #fd9404);
            }
        }

    }
}
</style>
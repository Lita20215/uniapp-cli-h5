<template>
    <view class="pending-container">
        <!-- 头部 -->
        <view class="header-box">
            <Header leftIconColor="#333" @back="handleBack">
                <view class="padding-pay flex flex-direction align-center">
                    <text>{{ title }}</text>
                </view>
            </Header>
        </view>
        <!-- 支付信息 -->
        <view class="address-info flex align-center justify-between">
            <view class="left flex flex-direction">
                <text class="name-phone">{{ name }}，{{ phone }}</text>
                <text class="address-detail">{{ addresses }}</text>
            </view>
        </view>
        <!-- 支付商品 -->
        <view class="goods-list">
            <!-- 商品信息 -->
            <view class="goods-box">
                <view class="goods-item flex align-center">
                    <image class="goods-img" :src="goodinfo.goodsImage"></image>
                    <view class="goods-info ">
                        <view class="goods-title flex justify-between">
                            <view class="goods-left">
                                <view class="title">{{ goodinfo.goodsName }}</view>
                                <view class="color" v-if="goodinfo.specs && goodinfo.specs.length">{{
                                    goodinfo.specs.join(',') }}</view>
                            </view>
                            <image class="status-img" src="/static//images/certifiedPro.png"></image>
                        </view>
                        <view class="goods-point flex justify-between align-center">
                            <view class=" pointtext">{{ goodinfo.point }}<text>积分+</text><text>{{
                                goodinfo.price }}元</text></view>
                            <text class="count">x{{ goodinfo.quantity }}</text>
                        </view>
                    </view>
                </view>
            </view>
            <!-- 支付价格 -->
            <view class="goods-box price-box flex justify-around align-center" v-if="title != '退款/售后'">
                <view class="price-up flex flex-direction align-center justify-around">
                    <text>您剩余的积分额度</text>
                    <text>{{ userPoint }}</text>
                    <text>已核减：{{ goodinfo.exchangeInfoPoint }}积分</text>
                </view>
                <view class="ver-line"></view>
                <view class="price-down flex flex-direction align-center">
                    <!-- <view>继续兑换</view> -->
                    <image class="duihuan" src="/static/images/duihuan.png" @click="goToChange"></image>
                    <text class="point">仅限今日使用</text>
                </view>
            </view>
            <!-- 提示 -->
            <view class="goods-box tips-box flex justify-between">
                <view class="value">
                    <image class="cart" src="/static/images/cartIcon.png"></image>
                    商品将在48小时内发货，我们将通过短信通知发货物流及售后信息，请注意查收（部分手机可能归入垃圾箱)
                </view>
            </view>
            <!-- 订单信息 -->
            <view class="goods-box order-box">
                <view class="order-title flex">
                    订单信息
                </view>
                <view class="order-item flex justify-between">
                    <view class="label">订单编号</view>
                    <view class="value flex align-center">
                        <text>{{ orderInfos.orderNo }}</text>
                        <view class="ver-line1"></view>
                        <text class="copy" @click="handleCopy">复制</text>
                    </view>
                </view>
                <view class="order-item flex justify-between">
                    <view class="label">下单时间</view>
                    <view class="value">{{ orderInfos.createdTime }}</view>
                </view>
                <view class="order-item flex justify-between">
                    <view class="label">订单状态</view>
                    <view class="value">{{ tabsObj[orderInfos.status] }}</view>
                </view>
                <view class="order-item flex justify-between">
                    <view class="label">实付金额</view>
                    <view class="value">{{ orderInfos.actualAmount }}元</view>
                </view>
                <view class="order-item flex justify-between">
                    <view class="label">支付方式</view>
                    <view class="value">支付宝支付</view>
                </view>
                <view class="order-item flex justify-between" v-if="orderInfos.paidTime">
                    <view class="label">支付时间</view>
                    <view class="value">{{ orderInfos.paidTime }}</view>
                </view>
                <view class="order-item flex justify-between">
                    <view class="label">配送方式</view>
                    <view class="value">免费包邮</view>
                </view>
            </view>
        </view>

        <!-- 固定底部 -->
        <view class="footer_box">
            <view class="footer_server flex align-center flex-end">
                <u-button type="info" @click="clickClent">联系客服</u-button>
                <u-button type="info" v-if="orderInfos.status == 3" @click="clickWl">查看物流</u-button>
                <u-button type="info" @click="clickClent" v-if="orderInfos.status == 2">极速退款</u-button>
            </view>
        </view>

        <!-- 查看物流 -->
        <LogiDetail :show="show" @close="close"></LogiDetail>
    </view>
</template>

<script>
import storage from '@/utils/storage';
import OrderAPI from '@/api/system/order';
export default {
    name: 'order',
    data() {
        return {
            userPoint: storage.get('user_point') || 0,
            show: false,
            orderInfos: {}, // 订单信息
            address: {},
            payinfo: {},
            title: '待发货',
            orderNo: '', // 订单编号
            tabsObj: {
                0: '待支付',
                2: '待发货',
                3: '待收货',
                4: '已完成',
                5: '退款/售后'
            },
        }
    },
    computed: {
        name() {
            return this.orderInfos?.address?.receiverName;
        },
        phone() {
            return this.orderInfos?.address?.phoneNumber;
        },
        addresses() {
            let address = this.orderInfos?.address;
            return address?.province + address?.city + address?.district + address?.detailedAddress;
        },
        goodinfo() {
            let info = {
                exchangeInfoPoint: this.orderInfos.sumPoint,
                exchangeInfoPrice: this.orderInfos.sumPrice,
            }
            if (Array.isArray(this.orderInfos.items) && this.orderInfos.items.length > 0) {
                info = {
                    ...info,
                    ...this.orderInfos?.items[0],
                    skuPrice: this.orderInfos.skuPrice * this.orderInfos?.items[0].quantity || 0, //商品原价
                    saveMoney: (Number(this.orderInfos.skuPrice) - Number(this.orderInfos.exchangeDetailPrice)) * this.orderInfos?.items[0].quantity, // 抵扣金额
                    specs: Object.values(this.orderInfos?.items[0]?.specs),
                }
            }
            return info;
        }
    },
    onShow() {
        
    },
    onLoad(options) {
        console.log(options, 'options');
        if (options.status == 2) {
            this.title = '待发货';
        } else if (options.status == 3) {
            this.title = '待收货';
        } else if (options.status == 4) {
            this.title = '已完成';
        } else {
            this.title = '退款/售后';
        }
        this.orderNo = options.orderNo;
        this.PaddengDetails(options.orderId);
    },
    methods: {
        close() {
            this.show = false;
        },
        // 订单详情
        PaddengDetails(orderId) {
            OrderAPI.getPaddengDetail(orderId).then(res => {
                this.orderInfos = res.data || {};
            })
        },
        handleBack() {
            console.log('999000888');
            uni.switchTab({
                url: `/pages/order/index`
            })
            // uni.navigateBack({
            //     delta: 1 // 返回上一页
            // })
        },
        // 联系客服
        clickClent() {
            uni.navigateTo({
                url: `/pages/ContactPage/index`
            })
        },
        // 去兑换
        goToChange() {
            this.$tab.switchTab(`/pages/point/index`)
        },
        // 查看物流
        clickWl() {
            this.show = true;
        },
        // 复制地址
        handleCopy() {
            uni.setClipboardData({
                data: this.orderInfos.orderNo,
                success: () => {
                    uni.showToast({
                        title: '订单号已复制',
                        icon: 'none'
                    });
                }
            });
        },
    }
}
</script>

<style lang="scss" scoped>
.pending-container {
    background-color: #f5f5f5;
    padding-bottom: 210rpx;

    .header-box {
        padding: 20rpx 10rpx;

        .padding-pay {

            text {
                font-weight: bold;
                font-size: 30rpx;
                color: #313131;
                margin-left: -10px;
            }
        }
    }

    // 支付信息
    .address-info {
        width: 100%;
        height: 186rpx;
        background: #FFFFFF;
        border: 1px solid #F4F4F4;
        padding: 35rpx 0 40rpx;
        background-image: url('/static/images/paddline.png');
        background-repeat: repeat-x;
        background-position: bottom;
        /* 图片放在底部 */
        background-size: auto 6rpx;

        .left {
            padding: 0 30rpx;
            font-size: 28rpx;
            color: #333333;

            .address-detail {
                margin-top: 17rpx;
                // 限制显示2行
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 2;
                overflow: hidden;
                text-overflow: ellipsis;
                word-wrap: break-word;
                word-break: break-all;
            }
        }


    }

    /* 商品列表 */
    .goods-list {
        width: 100%;
        padding: 20rpx;
        background-color: #f5f5f5;

        .goods-box {
            width: 100%;
            background-color: #fff;
            padding: 25rpx;
            border-radius: 20rpx;

            .goods-item {
                display: flex;
                background: #fff;
                border-radius: 30rpx;

                .goods-img {
                    width: 154rpx;
                    height: 154rpx;
                    background: #ccc;
                    border-radius: 20rpx;
                    margin-right: 20rpx;
                }

                .goods-info {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    min-width: 0;

                    .goods-title {
                        width: 100%;

                        .goods-left {
                            min-width: 0;

                            .title {
                                font-size: 30rpx;
                                color: #333333;
                                white-space: nowrap;
                                overflow: hidden;
                                text-overflow: ellipsis;
                            }

                            .color {
                                font-size: 26rpx;
                                color: #9B9B9B;
                                margin-top: 5px;
                            }
                        }

                        .status-img {
                            width: 125rpx;
                            height: 121rpx;

                            image {
                                width: 100%;
                                height: 100%;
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
        }

        .price-box {
            margin-top: 20rpx;
            width: 100%;
            height: 185rpx;
            background: linear-gradient(90deg, #FF744F, #FB4048);

            .price-up {
                font-size: 26rpx;
                color: #FFFFFF;

                text:nth-child(2) {
                    font-weight: bold;
                    font-size: 40rpx;
                }

            }

            .ver-line {
                width: 2rpx;
                height: 150rpx;
                border: 1px solid #FFEBBE;
                opacity: 0.2;
            }

            .price-down {
                .duihuan {
                    width: 195rpx;
                    height: 61rpx;
                    margin-bottom: 22rpx;
                    // font-weight: bold;
                    // color: #f8121d;
                    // background: linear-gradient(90deg, #fff6f6, #ffc87f);
                }

                text {
                    font-weight: bold;
                    font-size: 26rpx;
                    color: #FFEBBE;
                }

            }
        }

        .point {
            color: #FF4143;
        }

        .marg {
            margin: 0 4px;
        }

        // 配送方式
        .tips-box {
            margin-top: 20rpx;

            .value {
                font-size: 28rpx;
                color: #444444;

                .cart {
                    width: 50rpx;
                    height: 24rpx;
                    margin-right: 10px;

                }
            }
        }



        .order-box {
            margin-top: 20rpx;

            .order-img {
                width: 50rpx;
                height: 24rpx;
            }

            .order-title {
                font-weight: bold;
                font-size: 30rpx;
                color: #333333;

                text {
                    font-size: 26rpx;
                    color: #FF0000;
                }
            }

            .order-item {
                font-size: 28rpx;
                color: #444444;
                margin-top: 40rpx;

                .ver-line1 {
                    width: 1rpx;
                    height: 21rpx;
                    border: 1px solid #444444;
                    opacity: 0.5;
                    margin: 0 5px;
                }

                .copy {
                    font-size: 26rpx;
                    color: #444444;
                }
            }
        }
    }

    // 底部按钮样式
    .footer_box {
        position: fixed;
        bottom: 0px;
        width: 100%;
        height: 108rpx;

        .footer_server {
            width: 100%;
            height: 120rpx;
            background-color: #fff;
            display: flex;
            justify-content: flex-end;

            .u-button {
                width: 168rpx;
                height: 70rpx;
                margin-left: 13rpx;
                margin-right: 20rpx;
                background-color: #f5f5f5;
                border-radius: 10rpx;
                border: none;
            }
        }
    }
}
</style>
<template>
    <view class="pending-container">
        <!-- <view id="formCon">
        </view> -->
        <!-- <view style="width:100%;height: 300px;" v-html="htmls"></view> -->

        <!-- 头部 -->
        <view class="header-box">
            <Header leftIconColor="#333" @back="handleBack">
                <view class="padding-pay flex flex-direction align-center">
                    <text>待支付</text>
                    <view class="payinfo flex">请在
                        <u-count-down :time="180 * 60 * 60" format="HH:mm:ss" autoStart millisecond></u-count-down>
                        <text>内支付，逾期订单将自动取消</text>
                    </view>
                </view>
            </Header>
        </view>
        <!-- 支付信息 -->
        <view class="address-info flex align-center justify-between">
            <view class="left flex flex-direction">
                <text class="name-phone">{{ name }}，{{ phone | maskPhone }}</text>
                <text class="address-detail">{{ address }}</text>
            </view>
            <view class="rightText" @click="changeAddress">
                修改地址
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
                <view class="goods-tag flex align-center justify-between">
                    <view class="tag-text">48小时发货</view>
                    <view class="tag-text">品质保障</view>
                    <view class="tag-text">七天无理由</view>
                    <view class="tag-text">极速退款</view>
                </view>
            </view>
            <!-- 支付价格 -->
            <view class="goods-box price-box">
                <view class="price-up flex justify-between">
                    <text>原价</text>
                    <text>{{ goodinfo.skuPrice }}元</text>
                </view>
                <view class="price-down flex justify-between">
                    <view>可用<text class="point marg"> {{ goodinfo.exchangeInfoPoint }}积分 </text> 抵扣</view>
                    <text class="point">{{ goodinfo.saveMoney }}元</text>
                </view>
            </view>
            <!-- 配送方式 -->
            <view class="goods-box delivery-box flex justify-between">
                <view class="label">配送方式</view>
                <view class="value">免费包邮</view>
            </view>
            <!-- 支付方式 -->
            <view class="goods-box pay-box">
                <view class="pay-up flex justify-between">
                    <view class="left flex">
                        <image class="goods-img" src="/static/images/moneyIcon.png"></image>
                        <text>
                            可用
                            <text class="point marg"> {{ goodinfo.exchangeInfoPoint }}积分 </text>
                            抵扣<text class="point marg">{{ goodinfo.saveMoney }}</text>
                            元</text>
                    </view>
                    <view class="rightIcon">官方承保</view>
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
            <!-- 保障 -->
            <view class="safe-box goods-box flex">
                <image class="safe-img" src="/static/images/safeIcon.png"></image>
                <view class="safe-value">
                    安全守护
                    <text>（订单全程保障）</text>
                </view>
            </view>
        </view>

        <!-- 固定底部 -->
        <view class="footer_box">
            <view class="footer_tip flex align-center justify-center">
                <text>提交订单可用{{ goodinfo.exchangeInfoPoint }}积分抵扣现金</text>
            </view>
            <view class="footer_server flex align-center justify-center">
                <view class="product_server_price">
                    <view>合计: <text class="point marg"> {{ goodinfo.exchangeInfoPoint }} </text><text class="jifen"> 积分+
                        </text><text class="price"> {{ goodinfo.exchangeInfoPrice }}元 </text><text class="point yunfei">(免运费)
                        </text></view>
                    <view class="priceText">{{ goodinfo.exchangeInfoPoint }}积分已抵扣{{ goodinfo.saveMoney }}元</view>
                </view>
                <view class="product_server_button animation_button">
                    <view class="button" @click="handleSubmit">提交订单</view>
                </view>
            </view>
        </view>

        <!-- 挽留弹框 -->
        <RetainDiaolog :show="show1" @close="handleClose" @event="handleEvent" @exit="handleExit"></RetainDiaolog>
        <!-- 暂时放弃确认弹框 -->
        <TempDiaolog :show="show2" @close="handleClose2" @event="handleEvent2" @exit="handleExit2"></TempDiaolog>
        <!-- 确认支付弹框 -->
        <ConfirmPay :payinfo="payinfo" :show="show3" @close="handleClosePay" @confirm="handleConfirm"></ConfirmPay>

    </view>
</template>

<script>
import UserAPI from '@/api/system/user.js'
import OrderAPI from '@/api/system/order';
export default {
    name: 'order',
    data() {
        return {
            show1: false,
            show2: false,
            show3: false,
            hasOneShow: false, // 是否是第一次返回
            orderInfos: {}, // 订单信息
            name: '',
            phone: '',
            address: {},
            payinfo: {},
            orderNo: '', // 订单编号
            showForm: false,
            tabs: [{
                id: '0',
                name: '全部'
            },
            {
                id: '1',
                name: '待支付'
            }, {
                id: '2',
                name: '待发货'
            }, {
                id: '3',
                name: '待收货'
            },
            {
                id: '4',
                name: '已完成'
            },
            {
                id: '5',
                name: '退款/售后'
            }],
            htmls: '',

        }
    },
    filters: {
        maskPhone(phone) {
            if (!phone) return '';
            return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
        }
    },
    computed: {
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

        this.hasOneShow = false;
        // 获取用户地址
        this.getAddressesList();
        
    },
    onLoad(options) {
        console.log(options, 'options');
        this.orderNo = options.orderNo;
        this.PaddengDetails(options.orderId);
    },
    methods: {
        getAddressesList() {
            UserAPI.getAddresses().then(res => {
                console.log(res, 'res');
                this.addressList = res.data;
                // 如果用户选择过地址，就不走默认地址,前提是用户的地址列表里面有地址
                let selectedAddr = localStorage.getItem('selectedAddr');
                if (selectedAddr) {
                    let address = JSON.parse(selectedAddr)
                    if (address && address.id) {
                        let addressObj = this.addressList.filter(item => item.id == address.id)[0];
                        this.name = addressObj.receiverName;
                        this.phone = addressObj.phoneNumber;
                        this.address = addressObj?.province + addressObj?.city + addressObj?.district + addressObj?.detailedAddress;
                    }
                    return;
                }
            });
        },
        // 选择地址
        changeAddress() {
            this.$tab.navigateTo(`/pages/addrList/index?type=1`)
        },
        // 订单详情
        PaddengDetails(orderId) {
            OrderAPI.getPaddengDetail(orderId).then(res => {
                this.orderInfos = res.data || {};
                this.name = this.orderInfos?.address?.receiverName;
                this.phone = this.orderInfos?.address?.phoneNumber;
                this.address = this.orderInfos.address?.province + this.orderInfos.address?.city + this.orderInfos.address?.district + this.orderInfos.address?.detailedAddress;
            })
        },
        handleBack() {
            console.log(this.hasOneShow, 'hasOneShow');
            if (this.hasOneShow) {
                console.log('000');
                
                uni.switchTab({
                    url: `/pages/order/index`
                })
            } else {
                console.log('111');
                this.hasOneShow = true
                this.show1 = true;
            }
        },
        // 立即兑换
        handleEvent() {
            this.show1 = false;
            // 拉起支付弹框
        },
        // 暂时放弃
        handleExit() {
            this.show1 = false;
            this.show2 = true;

        },
        handleClose() {
            this.show1 = false;
        },
        handleEvent2() {
            this.show2 = false;
        },
        handleExit2() {
            uni.navigateBack({
                delta: 1 // 返回上一页
            })
            this.show2 = false;
        },
        handleClose2() {
            this.show2 = false;
        },
        // 提交订单
        handleSubmit() {
            // if (this.orderInfos?.skuPrice == 0) {
            //     uni.showToast({
            //         title: '商品已下架',
            //         icon: 'none'
            //     })
            //     return
            // }
            this.show3 = true;
            this.payinfo = {
                amount: this.orderInfos.actualAmount,
                goodName: this.goodinfo.goodsName,
            }
        },
        // 确认支付弹框
        handleConfirm() {
            this.show3 = false;
            OrderAPI.createH5Payment({
                outTradeNo: this.orderInfos.orderNo,
                subject: this.goodinfo.goodsName, // 商品名称
                totalAmount: 0.01,//this.orderInfos.actualAmount,
            }).then(res => {
                console.log(res, 'res666666');
                if (res.data) {
                    this.htmls = res.data;
                    console.log(this.htmls, '999', res.data);
                    this.showForm = true;
                    location.href = res.data;
                }
            })
        },
        handleClosePay() {
            this.show3 = false;
        }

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
            text-align: center;

            text {
                font-weight: bold;
                font-size: 30rpx;
                color: #313131;
            }

            .payinfo {
                padding-top: 12rpx;
                text-align: center;
                font-size: 23rpx;
                color: #333333;

                .u-count-down {
                    padding: 0 6rpx;
                    margin-top: -1px;

                    ::v-deep .u-count-down__text {
                        color: #FF0000 !important;
                    }
                }

                text {
                    font-size: 23rpx;
                    color: #6B6B6B;
                }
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
        /* 调整图片高度 */

        .left {
            flex: 1;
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

        .rightText {
            width: 80px;
            font-size: 25rpx;
            padding-right: 30rpx;
            color: #2C81FF;
            text-align: right;
            margin-top: 14rpx;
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
                // padding-bottom: 20rpx;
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
                    // justify-content: space-around;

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
                                margin-top: 15rpx;
                                white-space: nowrap;
                                overflow: hidden;
                                text-overflow: ellipsis;
                            }
                        }

                        .status-img {
                            min-width: 125rpx;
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

            .goods-tag {
                margin-top: 20rpx;
                .tag-text {
                    padding: 3px;
                    text-align: center;
                    font-family: PingFang SC;
                    font-weight: 300;
                    font-size: 26rpx;
                    color: #925926;
                    margin-left: 13rpx;
                    border-radius: 5rpx;
                    border: 1px solid #CBB39E;
                }
            }
        }

        .price-box {
            margin-top: 20rpx;

            .price-up {
                font-size: 30rpx;
                color: #333333;
            }

            .price-down {
                margin-top: 33rpx;
                color: #333333;

                text {
                    font-weight: bold;
                    font-size: 31rpx;
                    color: #FF4143;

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
        .delivery-box {
            margin-top: 20rpx;

            .value {
                font-weight: bold;
                font-size: 28rpx;
                color: #333333;
            }
        }

        // 支付方式
        .pay-box {
            margin-top: 20rpx;

            .pay-up {
                border-bottom: 1px solid #F5F5F5;
                padding-bottom: 26rpx;

                image {
                    width: 39rpx;
                    height: 39rpx;
                    margin-right: 11rpx;
                }

                .rightIcon {
                    width: 140rpx;
                    height: 40rpx;
                    background: #3A9F0F;
                    border-radius: 10rpx;
                    font-size: 28rpx;
                    color: #FFFFFF;
                    text-align: center;
                }
            }

            .pay-down {
                .pay-img {
                    margin-top: 32rpx;

                    image {
                        width: 47rpx;
                        height: 46rpx;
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

        .safe-box {
            margin-top: 20rpx;

            .safe-img {
                width: 48rpx;
                height: 48rpx;
            }

            .safe-value {
                margin-left: 15rpx;
                font-weight: bold;
                font-size: 30rpx;
                color: #333333;

                text {
                    font-size: 26rpx;
                    color: #FF0000;
                }
            }
        }
    }

    // 底部按钮样式
    .footer_box {
        position: fixed;
        bottom: -1px;
        width: 100%;
        height: 178rpx;

        .footer_tip {
            height: 58rpx;
            background-color: #FEF7DD;
            font-size: 27rpx;


            text {
                color: #FF0C06;
            }
        }

        .footer_server {
            height: 120rpx;
            background-color: #fff;

            .product_server_price {
                flex: 1;
                height: 100%;
                padding: 25rpx 0;
                text-align: center;
                color: #333;
                font-size: 24rpx;

                .price {
                    font-weight: bold;
                    font-size: 26rpx;
                    color: #333333;
                }

                .point {
                    font-size: 35rpx;
                    color: #FF4143;
                }

                .jifen {
                    font-size: 22rpx;
                    color: #FF4143;
                }

                .price {
                    font-size: 24rpx;
                    margin: 0 4px;
                    color: #999999;
                }

                .yunfei {
                    font-size: 24rpx;
                    margin: 0 4px;
                }

                .priceText {
                    margin-top: 5rpx;
                }
            }

            .product_server_button {
                width: 303rpx;
                height: 100%;
                line-height: 120rpx;
                text-align: center;
                color: #fff;
                background: linear-gradient(90deg, #FF475C, #FF1024);
                transition: background-color 0.3s ease;

                .button {
                    font-weight: bolder;
                    font-size: 40rpx;
                }
            }

            .animation_button {
                position: relative;
                overflow: hidden;

                /* 扫光层 */
                &::before {
                    content: '';
                    position: absolute;
                    top: -100%;
                    left: 0%;
                    width: 300%;
                    height: 300%;
                    background: linear-gradient(135deg,
                            rgba(252, 0, 21, 0) 0%,
                            rgba(235, 99, 37, 1) 100%,
                            rgba(252, 0, 21, 0) 100%);
                    transform: rotate(90deg);
                    animation: shine 3s infinite;
                    z-index: 1;
                    pointer-events: none;
                    /* 避免影响按钮点击 */
                }

                /* 背景变色层 */
                &::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background-color: transparent;
                    z-index: 0;
                    transition: background-color 0.3s ease;
                }

                .button,
                .buttonText {
                    position: relative;
                    z-index: 1; // 让文字在扫光层之上
                }
            }


            /* 扫光动画 */
            @keyframes shine {
                0% {
                    transform: translate(-100%, -100%) rotate(45deg);
                    opacity: 0;
                }

                25% {
                    opacity: 1;
                }

                100% {
                    transform: translate(100%, 100%) rotate(45deg);
                    opacity: 0;
                }
            }

        }
    }
}
</style>
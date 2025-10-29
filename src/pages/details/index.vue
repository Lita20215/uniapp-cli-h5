<template>
    <view class="details-container">
        <view class="avai_point">
            <Header @back="handleBack">
                <view class="rightText">可用积分：{{ userPoint }}</view>
            </Header>
        </view>
        <view class="good_detail">
            <view class="banner">
                <swiper class="swiper" circular indicator-active-color="rgba(0, 0, 0, .5)" :autoplay="true"
                    :indicator-dots="true">
                    <swiper-item v-for="(item, index) in goodInfos.bannerList" :key="index">
                        <image :src="item" @click="clickBanner(index)">
                        </image>
                    </swiper-item>
                </swiper>
                <view class="exchanged_box">
                    <Swiper :isVertical="true" height="50rpx">
                        <swiper-item class="exchangedInfo flex align-center" v-for="(item, index) in directlyList"
                            :key="index">
                            <image :src="item.coverImage" mode=""></image>
                            <view class="title">{{ item.title }}</view>
                        </swiper-item>
                    </Swiper>
                </view>
            </view>
            <view class="good_price">
                <view class="price_up flex justify-between">
                    <view class="left">【包邮】<text>{{ formatPoint(goodInfos.exchangeInfo) }}积分</text></view>
                    <view class="right flex">
                        <image src="/static/images/changeIcon1.png"></image>
                    </view>
                </view>
                <view class="price_down flex justify-between">
                    <view class="left"><text class="yuanjia">
                            原价￥{{ formatPrice(goodInfos.skus) }}</text><text>积分已为您节省{{ saveMoney }}元</text></view>
                    <view class="right flex align-center">
                        <image src="/static/images/hotIconB.png"></image>
                        <view class="text">已兑换{{ formatNumber(goodInfos.saleNum) }}</view>
                    </view>
                </view>
            </view>
            <view class="good_infos">
                <view class="good_title">
                    {{ goodInfos.subTitle || goodInfos.goodsName }}
                </view>
                <view class="good_sell flex justify-between">
                    <view class="tag_box flex">
                        <view class="tagName" @click="selIdx = index" v-for="(item, index) in displayTabs" :key="index"
                            :class="{ tagActive: selIdx == index ? true : '' }">{{ item }}</view>
                    </view>
                    <view class="freeShip">免运费</view>
                </view>
                <view class="good_btn" @click="handleSubmit">
                    立即兑换
                </view>
                <GoodTag @showMore="showMoreTag"></GoodTag>
            </view>
        </view>
        <!-- 厂家直供 -->
        <view class="directly_suppy listCommon">
            <view class="directly_title flex justify-between">
                <view class="title_name">厂家直供，仅剩{{ Math.floor(Math.random() * 200) }}件</view>
                <view class="title_right flex">
                    <text class="text">
                        超值兑换
                    </text>
                    <view>
                        <CountDown color="#FF0000"></CountDown>
                    </view>
                    <!-- <u-count-down :time="30 * 60 * 60 * 1000" format="HH:mm:ss:SSS" autoStart
                        millisecond></u-count-down> -->
                </view>
            </view>
            <!-- 厂家直供列表 -->
            <view class="directly_list">
                <Swiper :isVertical="true" height="140rpx" :intervalNum="2000">
                    <swiper-item v-for="(item, index) in directlyList" :key="index">
                        <view class="gooditem flex justify-between align-center">
                            <view class="goodinfo flex justify-between align-center">
                                <image :src="item.coverImage" mode=""></image>
                                <view class="goodTitle">{{ item.title }}，省了600元</view>
                            </view>
                            <view class="button" @click="handleSubmit">去兑换</view>
                        </view>
                        <view class="gooditem flex justify-between align-center">
                            <view class="goodinfo flex justify-between align-center">
                                <image src="/static/images/avatar.png" mode=""></image>
                                <view class="goodTitle">王**在3分钟前兑换了该商品，省了600元</view>
                            </view>
                            <view class="button" @click="handleSubmit">去兑换</view>
                        </view>
                    </swiper-item>
                </Swiper>
                <!-- <Swiper :isVertical="true" height="140rpx" :intervalNum="2000">
                    <swiper-item v-for="(item, index) in directlyList" :key="index">
                        <view class="gooditem flex justify-between align-center">
                            <view class="goodinfo flex justify-between align-center">
                                <image :src="item.coverImage" mode=""></image>
                                <view class="goodTitle">{{ item.title }}，省了600元</view>
                            </view>
                            <view class="button">去兑换</view>
                        </view>
                        
                    </swiper-item>
                </Swiper> -->
            </view>
        </view>
        <!-- 用户评价 -->
        <view class="eval_suppy listCommon" v-if="contentList && contentList.length">
            <view class="eval_title flex justify-between">
                <view class="title_name">用户评价(10万+)</view>
                <view class="title_right">99.99%<text class="text">好评度</text></view>
            </view>
            <!-- 评价列表 -->
            <view class="content-box">
                <view class="list" v-for="(item, index) in contentList" :key="index">
                    <view class="listItem">
                        <view class="image">
                            <image :src="item.avatar"></image>
                        </view>
                        <view class="itemText">
                            <view class="name">{{ item.username }}</view>
                            <!-- <view class="desc">{{ item.goodsName }}</view> -->
                        </view>
                        <view class="saleCount">
                            <image src="/static/images/xingxing.png"></image>
                            <image src="/static/images/xingxing.png"></image>
                            <image src="/static/images/xingxing.png"></image>
                            <image src="/static/images/xingxing.png"></image>
                            <image src="/static/images/xingxing.png"></image>
                        </view>
                    </view>
                    <view class="listContent">
                        <view class="evalText">{{ item.content }}
                        </view>
                        <view class="evalImage flex" v-if="item.imagesList && item.imagesList.length">
                            <image :src="itemc" v-for="(itemc, index1) in item.imagesList" :key="index1"></image>
                        </view>
                    </view>
                </view>
            </view>
            <!-- <view class="more-box">
                查看更多评论
            </view> -->
        </view>
        <!-- 商品详情 -->
        <view class="product_detail">
            <view class="product_detail_title">— 商品详情 —</view>
            <view class="product_detail_content">
                <view v-html="formatHtml"></view>
            </view>
        </view>
        <!-- 发货注意事项 -->
        <view class="asked_box">
            <image src="/static/images/askedImg.png"></image>
        </view>

        <!-- 固定底部 -->
        <view class="footer_box">
            <view class="footer_tip flex align-center justify-center">
                <image src="/static/images/laba.png"></image>
                <text>提示：积分减免的 {{ saveMoney }} 元将在下单时自动扣减</text>
            </view>
            <view class="footer_server flex align-center justify-center">
                <view class="product_server_left flex align-center justify-around">
                    <view class="home" @click="goToHome">
                        <image src="/static/images/home1.png"></image>
                        <view class="text">首页</view>
                    </view>
                    <view class="service" @click="clickClient">
                        <image src="/static/images/client.png"></image>
                        <view class="text">客服</view>
                    </view>
                </view>
                <view class="product_server_price">
                    <view class="price">{{ formatPrice(goodInfos.skus) }}</view>
                    <view class="priceText" @click="handleSubmit">原价购买</view>
                </view>
                <view class="product_server_button animation_button">
                    <view class="button" @click="handleSubmit">立即兑换</view>
                    <view class="buttonText">积分即将到期</view>
                </view>
            </view>
        </view>
        <!-- 确认订单弹框 -->
        <ConfirmDialog :address="address" :goodsInfo="goodInfos" :show="show" @close="closeShow"
            @showMoreTag="showMoreTag" @submit="submitOrder"></ConfirmDialog>
        <!-- 产品标签 -->
        <MoreTag :show="showMoreDialog" @close="closeMoreDialog"></MoreTag>
        <!-- 放大查看商品图 -->
        <u-popup class="big" :show="showBig" mode="center" @close="closeTag">
            <view class="image_box">
                <text>
                    {{ currentNum + 1 }}/{{ listLength }}
                </text>
                <swiper class="swiper-box" circular :current="currentNum" @change="swiperChange">
                    <swiper-item v-for="(item, index) in goodInfos.bannerList" :key="index">
                        <movable-area class="movable-area">
                            <movable-view class="movable-view" direction="all" :scale="true" :scale-min="1"
                                :scale-max="3" @click="clickImage(index)">
                                <image :src="item"></image>
                            </movable-view>
                        </movable-area>
                    </swiper-item>
                </swiper>
            </view>
        </u-popup>
    </view>
</template>
<script>
import ReviewsAPI from '@/api/system/reviews.js'
import UserAPI from '@/api/system/user.js'
import HomeAPI from '@/api/system/index.js';
import OrderAPI from '@/api/system/order.js';
import storage from '@/utils/storage'
import store from '@/store';
import {
    formatPoint,
    formatChildValue,
    formatPrice,
    formatNumber,
} from '@/utils/formatValue'
export default {
    data() {
        return {
            userPoint: storage.get('user_point'), // 用户的积分
            formatPoint,
            formatChildValue,
            formatPrice,
            formatNumber,
            goodsId: '',
            show: false,
            showBig: false,
            currentNum: 0, // 当前滑动到第几张照片
            listLength: 0,
            showMoreDialog: false,
            bannerList: [],
            goodInfos: {},// 商品详情
            goodsInfo: {}, // 
            selIdx: 1,
            tabs: [],
            address: {}, // 地址列表
            addressList: {},
            params: {
                goodsId: '',
                page: 1,
                pageSize: 10,
                hasImages: '',
                rating: ''
            },
            directlyList: [{
                coverImage: '/static/images/avatar1.png',
                title: '孙**在8分钟前兑换了该商品'
            }, {
                coverImage: '/static/images/avatar2.png',
                title: '张**在2分钟前兑换了该商品'
            }, {
                coverImage: '/static/images/avatar3.png',
                title: '李**在3分钟前兑换了该商品'
            }, {
                coverImage: '/static/images/avatar1.png',
                title: '钱**在12分钟前兑换了该商品'
            }],
            contentList: [], // 该商品的评价信息
        }
    },
    computed: {
        saveMoney() {
            if (Array.isArray(this.goodInfos.skus) && this.goodInfos.skus.length > 0) {
                var price1 = this.goodInfos.skus[0]?.price;
            }
            if (Array.isArray(this.goodInfos.exchangeInfo) && this.goodInfos.exchangeInfo.length > 0) {
                var price2 = this.goodInfos.exchangeInfo[0]?.price;
            }
            return (price1 - price2);
        },
        formatHtml() {
            if (this.goodInfos.goodsDesc) {
                var html = this.goodInfos.goodsDesc.replace(/<img([^>]+)>/g, '<img$1 style="width:100%;height:auto;display:block">');
            }
            return html;
        },
        displayTabs() {
            return this.tabs && this.tabs.length > 3 ? this.tabs.slice(0, 3) : this.tabs;
        }
    },

    onLoad(options) {
        console.log(options, 'options---');
        this.goodsId = options.id;
        this.params.goodsId = options.id;
        this.getGoodsDetail()
        // 获取用户的默认地址
        this.getDefaultAddr();
        // 获取商品的评价信息
        this.getGoodsReview();

    },
    onShow() {
        // 获取用户地址
        this.getAddressesList();
        // 获取积分
        store.dispatch('getUserPoint');
        setTimeout(() => {
            console.log('0001223343');

            this.userPoint = storage.get('user_point');
        }, 500)

        // this.getDefaultAddr();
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
                        this.address = this.addressList.filter(item => item.id == address.id)[0];
                    }
                    return;
                } else {
                    this.address = this.addressList[0];
                }
            });
        },
        // 默认地址
        getDefaultAddr() {
            UserAPI.getDefaultAddr().then(res => {
                this.address = res.data;
            });
        },
        getGoodsDetail() {
            HomeAPI.getGoodDetail(this.goodsId).then(res => {
                console.log(res, 'res--data');
                this.goodInfos = res.data;
                // 获取轮播图
                try {
                    const goodsImageThumbBig = JSON.parse(this.goodInfos.goodsImageThumbBig);
                    this.goodInfos.bannerList = Array.isArray(goodsImageThumbBig) ? goodsImageThumbBig : [];
                    this.listLength = this.goodInfos.bannerList.length;
                    this.bannerList = this.goodInfos.bannerList.map((item) => {
                        return { url: item }
                    })
                    console.log(this.bannerList, 'this.bannerList');
                } catch (e) {
                    console.warn('Failed to parse');
                }



                // 卖点
                let salePoint = this.formatChildValue(this.goodInfos.attrFormat);
                console.log(salePoint, 'salePoint');
                if (salePoint) {
                    this.tabs = salePoint.split('|')
                }

                // 商品规格
                try {
                    let goodsSpec = JSON.parse(this.goodInfos.goodsSpec);
                    let goodsSpecList = Array.isArray(goodsSpec) ? goodsSpec : [];
                    this.goodInfos.goodsSpec = goodsSpecList && goodsSpecList.length && goodsSpecList.map((item) => {
                        return {
                            selIdx: 0,
                            SpecName: item.SpecName,
                            SpecValues: item.SpecValues && item.SpecValues.split(',')
                        }
                    })
                } catch (e) {
                    console.warn('Failed to parse');
                }
                // 商品详情
            })
        },
        // 获取商品的评价信息
        getGoodsReview() {
            ReviewsAPI.getGoodReview(this.params).then(res => {
                if (res.data) {
                    this.contentList = res.data.map((item) => {
                        // 安全解析 images 字符串
                        let imagesList = [];
                        if (item.images) {
                            try {
                                const parsedImages = JSON.parse(item.images);
                                imagesList = Array.isArray(parsedImages) ? parsedImages : [];
                            } catch (e) {
                                console.warn('Failed to parse images for review:', item.id, e);
                            }
                        }
                        return {
                            ...item,
                            imagesList
                        }
                    })
                    console.log(this.contentList, 'this.contentList');
                }
            })
        },
        handleBack() {
            let fromPage = localStorage.getItem('fromPage');
            // 检查是否有历史记录
            if (fromPage && fromPage.length) {
                // 有历史记录，正常返回
                uni.switchTab({
                    url: '/' + fromPage
                });
            } else {
                // 没有历史记录，跳转到首页
                uni.switchTab({
                    url: '/pages/home/index'
                });
            }
        },

        // 去首页
        goToHome() {
            uni.navigateTo({
                url: '/pages/home/index'
            })
        },
        // 去客服页
        clickClient() {
            uni.navigateTo({
                url: '/pages/ContactPage/index'
            })
        },
        // 确认订单
        handleSubmit() {
            this.show = true;
            // // 如果用户选择过地址，就不走默认地址
            // let selectedAddr = localStorage.getItem('selectedAddr');
            // if (selectedAddr) {
            //     this.address = JSON.parse(selectedAddr)
            //     console.log('99');
            //     return;
            // }
            // 获取用户的默认地址
            this.getDefaultAddr();
            this.goodsInfo = this.goodInfos;
        },
        showMoreTag() {
            this.showMoreDialog = true;
        },
        closeShow() {
            this.show = false;
        },
        closeMoreDialog() {
            this.showMoreDialog = false;
        },
        // 创建支付订单
        submitOrder(items) {
            if (!this.address) {
                uni.showToast({
                    title: '请选择收货地址',
                    icon: 'none'
                });

                return;
            }
            uni.showLoading({
                title: '即将跳转支付...',
                icon: 'none'
            });
            console.log(this.address, '');
            setTimeout(() => {
                let pramas = {
                    items,
                    address: this.address,
                    remark: ''
                }
                OrderAPI.createPayOrder(pramas).then(res => {
                    console.log(res, 'res8888');
                    uni.navigateTo({
                        url: `/pages/pendingPay/index?orderId=${res.data.orderId}&orderNo=${res.data.orderNo}`
                    })
                })
            }, 500)
        },
        clickBanner(index) {
            this.showBig = true;
            this.currentNum = index;
        },
        closeTag() {
            this.showBig = false;
        },
        swiperChange({ detail }) {
            this.currentNum = detail.current;
            console.log(event, 'event');

        },
        clickImage(index) {
            this.showBig = false;
        }
    }
}
</script>

<style lang="scss" scoped>
.details-container {
    position: relative;
    padding-bottom: 180rpx;

    .avai_point {
        width: 100%;
        height: 68rpx;
        line-height: 68rpx;
        padding: 0 10px;
        background: rgba(0, 0, 0, 0.5);
        color: #fff;
        position: fixed; // 固定定位
        top: 0;
        left: 0;
        z-index: 999; // 确保在其他内容之上
        box-sizing: border-box;

        .rightText {
            text-align: right;
        }
    }

    .good_detail {
        .banner {
            width: 100%;
            height: 750rpx;
            background: #f5f5f5;
            position: relative;

            .swiper {
                width: 100%;
                height: 750rpx;
            }

            image {
                width: 100%;
                height: 100%;
            }

            .exchanged_box {
                width: 323rpx;
                height: 50rpx;
                border-radius: 25rpx;
                position: absolute;
                top: 75rpx;
                left: 20rpx;
                background: rgba(0, 0, 0, 0.3);
                z-index: 9999;

                .exchangedInfo {
                    height: 50rpx;
                    padding: 0 17rpx;

                    image {
                        width: 30rpx;
                        height: 30rpx;
                        border-radius: 50%;
                        background-color: #000000;
                    }

                    .title {
                        font-size: 20rpx;
                        color: #fff;
                        margin-left: 11rpx;
                    }
                }

                .exchangedTitle {}
            }
        }

        .good_price {
            width: 100%;
            height: 120rpx;
            background-image: url('/static/images/goodPriceBg.png');
            background-size: 100% 100%;
            background-repeat: no-repeat;
            color: #fff;
            box-sizing: border-box;
            padding: 10px;

            .price_up {
                .left {
                    font-weight: 400;
                    font-size: 27rpx;

                    text {
                        font-size: 33rpx;
                    }
                }

                .right {
                    image {
                        width: 172rpx;
                        height: 42rpx;
                        margin-right: 14rpx;
                    }

                    .text {
                        font-family: zihun2hao-liliangcuheiti;
                        font-weight: 400;
                        font-size: 33rpx;
                    }
                }
            }

            .price_down {
                // margin-top: 12rpx;

                .left {
                    font-weight: 400;
                    font-size: 25rpx;

                    .yuanjia {
                        text-decoration: line-through; // 添加删除线
                        margin-right: 10px;
                    }
                }

                .right {
                    image {
                        width: 20rpx;
                        height: 24rpx;
                        margin-right: 14rpx;
                    }

                    .text {
                        font-family: zihun2hao-liliangcuheiti;
                        font-weight: 400;
                        font-size: 24rpx;
                    }
                }
            }
        }

        .good_infos {
            padding: 19rpx;
            background: #fff;

            .good_title {
                font-weight: bold;
                font-size: 33rpx;
                color: #333333;

            }

            .good_sell {
                width: 100%;
                margin: 21rpx 0;

                .tag_box {
                    flex: 1;

                    .tagName {
                        // width: 112rpx;
                        height: 41rpx;
                        line-height: 41rpx;
                        padding: 0 4px;
                        border-radius: 10rpx;
                        background-color: #FF0000;
                        font-size: 24rpx;
                        color: #FFFFFF;
                        text-align: center;
                        margin-right: 15rpx;
                    }
                }

                .freeShip {
                    width: 95rpx;
                    height: 40rpx;
                    color: #925926;
                    font-size: 24rpx;
                    text-align: center;
                    background: linear-gradient(90deg, #fff2d8, #fee6c2);
                    border: 1px dotted #fbdcae;
                }
            }

            .good_btn {
                width: 100%;
                height: 80rpx;
                line-height: 80rpx;
                text-align: center;
                font-weight: bold;
                font-size: 35rpx;
                color: #FFFFFF;
                border-radius: 15rpx;
                background-image: linear-gradient(to right, #ff0000 50%, #fd9404);
            }
        }
    }

    .listCommon {
        width: 100%;
        margin-top: 15rpx;
        padding: 19rpx;
        background-color: #fff;
    }

    .directly_suppy {
        width: 100%;
        height: 258rpx;
        padding: 19rpx;
        background-color: #fff;
        margin-top: 15rpx;

        .directly_title {
            font-size: 27rpx;

            .title_name {
                font-weight: bold;
                color: #333333;
            }

            .title_right {
                font-weight: bold;
                color: #FF0000;

                text {
                    margin-right: 10rpx;
                }

                .u-count-down {
                    ::v-deep .u-count-down__text {
                        color: #FF0000 !important;
                    }
                }

            }
        }

        .directly_list {
            margin-top: 25rpx;

            .gooditem {
                padding: 15rpx 0 15rpx 0;

                .goodinfo {
                    image {
                        width: 50rpx;
                        height: 50rpx;
                        border-radius: 50%;
                        background-color: #f5f5f5;
                    }

                    .goodTitle {
                        font-size: 24rpx;
                        color: #666666;
                        margin-left: 5px;
                    }
                }

                .button {
                    width: 150rpx;
                    height: 50rpx;
                    line-height: 50rpx;
                    background-color: #FF0000;
                    color: #fff;
                    text-align: center;
                    border-radius: 25rpx;

                }
            }
        }

    }

    // 评价系统
    .eval_suppy {
        z-index: 9999;
        padding-bottom: 0px;

        .eval_title {
            font-size: 30rpx;
            padding-top: 31rpx;

            .title_name {
                font-weight: bold;
                color: #333333;
            }

            .title_right {
                font-size: 26rpx;
                font-weight: bold;
                color: #FF0000;

                text {
                    color: #979797;
                    margin-left: 10px;
                }
            }
        }

        .content-box {
            .list {
                padding: 36rpx 0;
                border-bottom: 1px solid #F2F2F2;
            }

            .listItem {
                width: 100%;
                height: 70rpx;
                // 
                background-color: #FFFFFF;
                display: flex;
                align-items: center;
                border-radius: 20rpx;

                .image {
                    width: 70rpx;
                    height: 70rpx;
                    border-radius: 15rpx;
                    background-color: #f5f5f5;

                    image {
                        width: 100%;
                        height: 100%;
                        border-radius: 15rpx;
                    }
                }

                .itemText {
                    flex: 1;
                    height: 70rpx;
                    margin-left: 19rpx;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;

                    .name {
                        font-size: 28rpx;
                        color: #333333;
                    }

                    .desc {
                        color: #999;
                        font-size: 22rpx;
                    }


                }

                .saleCount {
                    image {
                        width: 28rpx;
                        height: 27rpx;
                        margin-left: 14rpx;
                    }
                }
            }

            .listContent {
                .evalText {
                    font-size: 26rpx;
                    color: #333333;
                    padding: 36rpx 0;
                }

                .evalImage {

                    image {
                        width: 30%;
                        height: 200rpx;
                        background-color: #c9c9c9;
                        border-radius: 12rpx;
                        margin: 0 10px;
                    }
                }
            }
        }

        .more-box {
            width: 100%;
            height: 70rpx;
            line-height: 70rpx;
            font-size: 28rpx;
            color: #CE1111;
            text-align: center;
        }
    }

    // 商品详情
    .product_detail {
        .product_detail_title {
            height: 105rpx;
            line-height: 105rpx;
            text-align: center;
            font-size: 30rpx;
            color: #0A0A0A;
            background: #F5F5F5;

        }

        .product_detail_content {
            padding: 19rpx;
            background: #fff;

        }
    }

    // 注意事项
    .asked_box {
        width: 100%;
        height: 1170rpx;

        image {
            width: 100%;
            height: 100%;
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
            background-color: #FFE2E4;
            font-size: 27rpx;

            image {
                width: 31rpx;
                height: 28rpx;
                margin-right: 19rpx;
            }

            text {
                color: #FF0C06;
            }
        }

        .footer_server {
            height: 120rpx;
            background-color: #F5F5F5;

            .product_server_left {
                background-color: #fff;
                height: 100%;
                flex: 1;

                .service {
                    margin-left: -40rpx;
                }

                image {
                    width: 37rpx;
                    height: 37rpx;
                }

                .text {
                    font-size: 24rpx;
                    color: #000000;
                }

            }

            .product_server_price {
                width: 217rpx;
                height: 100%;
                padding: 15rpx 0;
                text-align: center;
                color: #A65800;
                background-color: #FFE7CC;

                .price {
                    font-weight: bold;
                    font-size: 46rpx;
                    color: #A65800;
                }
            }

            .product_server_button {
                width: 303rpx;
                height: 100%;
                text-align: center;
                padding: 15rpx 0;
                color: #fff;
                background: linear-gradient(90deg, #FF475C, #FF1024);
                transition: background-color 0.3s ease;

                .button {
                    font-weight: bolder;
                    font-size: 38rpx;
                }

                .buttonText {}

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

    .big {


        ::v-deep .u-popup__content {
            width: 100%;
            background: rgba(0, 0, 0, 0.6);
            padding: 10px 0 0;
        }
    }

    // 标签弹框
    .image_box {
        width: 100%;
        height: 500px;
        color: #fff;

        text {
            float: right;
            margin-right: 10px;
        }

        .swiper-box {
            width: 100%;
            height: 100%;

            .movable-area {
                width: 100%;
                height: 100%;
            }

            .movable-view {
                width: 100%;
                height: 100%;

                image {
                    width: 100%;
                    height: 100%;
                }
            }
        }
    }
}
</style>
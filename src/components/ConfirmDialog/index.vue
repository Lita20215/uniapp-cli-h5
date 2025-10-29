<template>
    <u-popup :show="showFlag" :round="20" @close="closeTag" :lock-scroll="true">
        <view class="popup_box">
            <view class="popup_title_box flex align-center justify-between">
                <view class="title_box flex align-center justify-center">
                    <view class="popup_title">确认订单</view>
                    <view class="popup_title_tag">
                        【包邮】
                    </view>
                </view>
                <view class="closeIcon">
                    <u-icon size="18" color="#333333" name="close" @click="closeTag"></u-icon>
                </view>
            </view>
            <!-- 地址选择 -->
            <view class="address_box flex justity-bettween">
                <view class="listItem flex">
                    <view class="image">
                        <u-icon size="20" color="#9E9E9E" name="map"></u-icon>
                    </view>
                    <view class="itemText" v-if="addressObj && addressObj.id">
                        <view class="info">{{ addressObj.receiverName }},{{ addressObj.phoneNumber }}</view>
                        <view class="addr">
                            {{ addressObj.province + addressObj.city + addressObj.district + addressObj.detailedAddress
                            }}
                        </view>
                    </view>
                    <view class="itemText" v-else @click="changeAddress">
                        请选择地址
                    </view>
                    <u-icon size="15" color="#9E9E9E" name="arrow-right" @click="changeAddress"></u-icon>
                </view>
            </view>
            <view class="line"></view>
            <!-- 商品信息 -->
            <view class="popup_info_box">
                <view class="listItem">
                    <view class="image">
                        <image :src="goodsInfoObj.goodsCover"></image>
                    </view>
                    <view class="itemText">
                        <view class="title">{{ goodsInfoObj.goodsName }}</view>
                        <view class="point">{{ formatPoint(goodsInfoObj.exchangeInfo) }} 积分</view>
                        <view class="seleted">已选: <text v-for="(item, index) in specsArr" :key="index">
                                {{ item }}</text>
                        </view>
                    </view>
                </view>
            </view>
            <!-- 商品标签 -->
            <GoodTag @showMore="showMoreTag"></GoodTag>
            <!-- 规格 -->
            <scroll-view style="height: 260px; padding-bottom:65px;" scroll-y="true" class="popup_mode_box">
                <!-- <scroll-view style="height: 230px;" scroll-y="true"> -->
                <view class="sku_item" v-for="(item, index) in goodsInfoObj.goodsSpec" :key="index">
                    <view class="mode_title">{{ item.SpecName }}</view>
                    <view class="mode_box flex">
                        <view class="tagName" @click="changeSpec(item, index1)"
                            v-for="(itemc, index1) in item.SpecValues" :key="index1"
                            :class="{ tagActive: item.selIdx == index1 ? true : '' }">{{ itemc }}</view>
                    </view>
                </view>
                <!-- </scroll-view> -->
                <view class="mode_num flex justify-between">
                    <view class="mode_title">购买数量</view>
                    <view class="mode_box flex">
                        <u-number-box bgColor="#fff" v-model="quantity" @change="numberChange"></u-number-box>
                    </view>
                    <!-- :iconStyle="{backgroundColor:'#fff'}" -->
                </view>
            </scroll-view>
            <view class="bottom_btn">
                <view class="tips">*以上信息加密发送</view>
                <u-button :disabled="isDisable" class="popup_btn" @click="submit">
                    立即兑换
                </u-button>
            </view>
        </view>
    </u-popup>
</template>

<script>
import { debounce } from '@/utils/common.js';
import GoodTag from "../GoodTag/index.vue";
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
            disabled: false,
            showFlag: false,
            quantity: 1, // 购买数量
            addressObj: {},
            goodsInfoObj: {},
            specsArr: [],//已选择的规格信息
            skusList: [], // sku信息
            skuinfo: [], // 当前选中的sku组合
            exchangeDetails: [],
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
    computed: {
        isDisable() {
            // 优化后的逻辑，避免深层嵌套访问
            if (!this.skuinfo || this.skuinfo.length === 0) {
                return false;
            }
            return this.skuinfo[0].stock == 0;
            // return this.skuinfo && this.skuinfo.length && this.skuinfo[0].stock == 0 ? true : false;
        }
    },
    props: {
        show: {
            type: Boolean,
            default: false
        },
        address: {
            type: Object,
            default: () => {
                return {}
            }
        },
        goodsInfo: {
            type: Object,
            default: () => {
                return {}
            }
        }
    },
    watch: {
        show(value) {
            this.showFlag = value;
        },
        address(value) {
            console.log(value, 'value');
            this.addressObj = value;
        },
        goodsInfo(value) {
            console.log(value, 'value111');
            this.goodsInfoObj = value;
            this.specsArr = this.goodsInfoObj.goodsSpec && this.goodsInfoObj.goodsSpec.map((item, index) => {
                return item.SpecValues[item.selIdx];
            })
            this.skusList = this.goodsInfoObj.skus;
            this.skuinfo = this.goodsInfoObj.skus;
            this.exchangeDetails = this.goodsInfoObj.exchangeDetails;
            console.log(this.skusList, 'this.skusList');
        },

    },
    methods: {
        numberChange(val) {

        },
        // 选择规格
        changeSpec(item, index1) {
            console.log(item, 'item', index1);

            item.selIdx = index1;
            console.log(this.goodsInfoObj,'this.goodsInfoObj');
            
            this.specsArr = this.goodsInfoObj.goodsSpec && this.goodsInfoObj.goodsSpec.map((itemc, index) => {
                // 添加边界检查
                if (!itemc.SpecValues || itemc.SpecValues.length <= item.selIdx) {
                    return '';
                }
                return itemc.SpecValues[item.selIdx];
            }) || [];
            let skuinfo = this.skusList.filter(item => item.skuSpecFormat == this.specsArr.join(','))
            console.log(skuinfo, 'skuinfo');
            this.skuinfo = skuinfo;
            if (skuinfo && skuinfo.length > 0) {
                this.goodsInfoObj.goodsCover = skuinfo[0].skuImage;
            }
        },
        closeTag() {
            this.$emit('close');
        },
        showMoreTag() {
            this.$emit('showMoreTag');
        },
        changeAddress() {
            if (this.addressObj && this.addressObj.id) {
                this.$tab.navigateTo(`/pages/addrList/index?type=1`)
                return;
            }
            this.$tab.navigateTo(`/pages/newAddr/index`)
        },
        // 提交订单
        submit: debounce(function () {
            let specsArr = this.goodsInfoObj.goodsSpec && this.goodsInfoObj.goodsSpec.map((item, index) => {
                let objItem = { [`additionalProp${index + 1}`]: item.SpecValues[item.selIdx] }
                return objItem;
            })
            let specs = {}; // 提交订单的规格
            let specStr = '';
            if (specsArr && specsArr.length > 0) {
                specs = Object.assign({}, ...specsArr);
            } else { }
            // 拿到不同规格的价格、skuid、积分
            let skuPriceInfo = []
            if (this.skuinfo && this.skuinfo.length > 0) {
                let { price, id, point } = this.skuinfo[0]
                skuPriceInfo = this.exchangeDetails.filter(item => item.skuId == id)
            }
            this.$emit('submit', [
                {
                    goodsId: this.goodsInfoObj.goodsId,
                    skuId: skuPriceInfo && skuPriceInfo.length > 0 ? skuPriceInfo[0].skuId : '',
                    goodsName: this.goodsInfoObj.goodsName,
                    goodsImage: this.goodsInfoObj.goodsCover,
                    specs,
                    price: skuPriceInfo && skuPriceInfo.length > 0 ? skuPriceInfo[0].price : '', // 实付
                    point: skuPriceInfo && skuPriceInfo.length > 0 ? skuPriceInfo[0].point : '', // 积分
                    quantity: this.quantity,
                }
            ]);
        }, 2000, true),

    }
}
</script>

<style lang="scss" scoped>
// 搜索框样式
.popup_box {
    width: 100%;
    height: 600px;
    z-index: 999; // 确保在其他内容之上
    box-sizing: border-box;
    padding: 27rpx 30rpx 100px;
    border-radius: 30rpx;
    position: relative;
    // 添加以下属性禁止滚动
    overflow: hidden;
    touch-action: none; // 禁止触摸操作引起的滚动和缩放

    .line {
        width: 110%;
        height: 14rpx;
        margin-left: -30rpx;
        background: #F4F4F4;
        // 添加以下属性禁止滚动
        overflow: hidden;
        touch-action: none; // 禁止触摸操作引起的滚动和缩放
    }

    .address_box {
        width: 100%;
        padding: 27rpx 0;

        .image {
            width: 20px;
        }

        .listItem {
            width: 100%;
            background-color: #FFFFFF;
            display: flex;
            align-items: center;
            border-radius: 20rpx;

            .itemText {
                flex: 1;
                box-sizing: border-box;
                padding: 0 20rpx;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                min-width: 0; // 重要：允许flex项目收缩

                .info {
                    font-weight: 400;
                    font-size: 26rpx;
                    color: #333333;

                }

                .addr {
                    font-weight: 400;
                    font-size: 26rpx;
                    color: #333333;
                    margin-top: 15rpx;
                    overflow: hidden;
                    white-space: nowrap;
                    text-overflow: ellipsis;
                }
            }

            u-icon {
                width: 20px;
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

        .popup_title_tag {
            width: 120rpx;
            height: 39rpx;
            background: #52C419;
            color: #fff;
            text-align: center;
        }
    }

    .popup_info_box {
        margin-top: 20rpx;

        .listItem {
            width: 100%;
            // height: 70rpx;
            background-color: #FFFFFF;
            display: flex;
            align-items: center;
            border-radius: 20rpx;

            .image {
                width: 180rpx;
                height: 180rpx;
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
                max-width: 450rpx;
                height: 180rpx;
                margin-left: 19rpx;
                display: flex;
                flex-direction: column;
                justify-content: space-between;

                .title {
                    font-weight: 400;
                    font-size: 28rpx;
                    color: #000000;
                    white-space: nowrap; // 禁止换行
                    overflow: hidden; // 超出隐藏
                    text-overflow: ellipsis; // 添加省略号
                }

                .point {
                    font-weight: 500;
                    font-size: 47rpx;
                    color: #FF4143;
                    font-weight: bold;
                }

                .seleted {
                    font-weight: 400;
                    font-size: 26rpx;
                    color: #333333;

                    text {
                        font-weight: 500;
                        font-size: 26rpx;
                        color: #FF4143;
                        margin-left: 10rpx;
                    }
                }
            }
        }
    }

    // 规格
    .popup_mode_box {
        .mode_title {
            margin-top: 40rpx;
        }

        .mode_box {
            margin-top: 29rpx;
            flex-wrap: wrap;

            .tagName {
                min-width: 156rpx;
                padding: 0 10px;
                height: 56rpx;
                line-height: 56rpx;
                border-radius: 28rpx;
                text-align: center;
                background: #F6F6F6;
                margin-right: 22rpx;
                margin-top: 22rpx;

                .u-number-box {
                    ::v-deep .uni-input-input {
                        background: #f5f5f5 !important;
                    }
                }
            }

            .tagActive {
                background: #FF4243;
                color: #fff;
            }
        }
    }

    // 底部按钮
    .bottom_btn {
        width: 100%;
        padding: 0 30rpx;
        position: absolute;
        bottom: 10px;
        left: 0;

        .tips {
            font-size: 28rpx;
            color: #D92F21;
            text-align: center;
            margin-bottom: 20rpx;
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

            background-image: linear-gradient(to right, #f85a1b 20%, #ff0000);
        }
    }
}
</style>
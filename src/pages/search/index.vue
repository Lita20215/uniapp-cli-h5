<template>
    <view class="search-container">
        <!-- 头部搜索栏 -->
        <Header leftIconColor="#333" @back="handleBack">
            <view class="search-box flex align-center">
                <view class="formBox">
                    <u--form :borderBottom="false" labelPosition="left" :model="model1" ref="uForm">
                        <u-form-item leftIcon="search" :leftIconStyle="{ color: '#444444', fontSize: '24px' }" label=" "
                            prop="model1.keyword" :borderBottom="false" ref="item1">
                            <u--input :focus="true" ref="uInput" maxlength="50" clearable placeholder="请输入"
                                v-model="model1.keyword" border="none"></u--input>
                        </u-form-item>
                    </u--form>
                </view>
                <view class="righticon" @click="handleSearch">搜索</view>
            </view>
        </Header>

        <!-- 历史记录 -->
        <view class="records-box" v-if="!showRecord">
            <view class="title">
                <text>历史记录</text>
                <u-icon name="trash" color="#484848" size="25" @click="handleTrash"></u-icon>
            </view>
            <view class="list flex">
                <view class="tagItem" v-for="(item, index) in historyList" :key="index" @click="handleAdd(item)">{{
                    item && item.length > 10 ? item.substring(0, 10) + '...' : item
                }}</view>
            </view>
        </view>
        <!-- 查询列表 -->
        <view class="content-box">
            <view class="listItem" v-for="(item, index) in contentList" :key="index" @click="goToDetail(item)">
                <view class="image">
                    <image :src="item.goodsCover"></image>
                </view>
                <view class="itemText">
                    <view class="title">{{ item.goodsName }}</view>
                    <view class="count">
                        <view class="point">{{ formatPoint(item.exchangeInfo) }}积分</view>
                        <text class="saleCount">已售{{ item.saleNum }}件</text>
                    </view>
                </view>
            </view>
            <!-- 暂无数据 -->
            <view v-show="!showRecord && searchFlag" class="noData flex flex-direction justify-center align-center">
                <image src="/static/images/nodata.png" mode=""></image>
                <view class="noData-tip">暂无商品</view>
            </view>
        </view>
    </view>
</template>

<script>
import storage from '@/utils/storage'
import {
    formatPoint,
} from '@/utils/formatValue'
import HomeAPI from '@/api/system/index.js'
export default {
    data() {
        return {
            formatPoint,
            searchFlag: false,
            model1: {
                keyword: ''
            },
            queryParams: {
                tags: undefined,
                nameKeyword: '',
                page: 1,
                pageSize: 100
            },
            contentList: []
        }
    },

    computed: {
        showRecord() {
            return this.contentList && this.contentList.length > 0
        },

        historyList() {
            let str = [...new Set(this.$store.state.user.history)]
            return str;
        }
    },
    watch: {
        historyList: {
            handler(newVal) {
                console.log('historyList 发生了变化:', newVal);
            },
            deep: true,
            immediate: true
        }
    },
    onLoad(options) {

    },
    mounted() {
        // 页面加载完成后自动聚焦到输入框
        
    },
    methods: {
        handleBack() {
            uni.navigateBack({
                delta: 1 // 返回上一页
            })
        },
        // 商品列表
        getGoodsList() {
            // this.queryParams.tags = 0;
            this.searchFlag = true;
            HomeAPI.getGoodList(this.queryParams).then(res => {
                console.log(res, 'res44');
                if (res.data?.items && res.data?.items.length) {
                    this.contentList = res.data.items;
                } else {
                    this.contentList = [];
                }
            })
        },
        handleSearch() {
            this.queryParams.nameKeyword = this.model1.keyword;
            if (this.queryParams.nameKeyword) {
                this.$store.dispatch('setHistory', this.queryParams.nameKeyword)
                this.getGoodsList();
            }
        },
        // 清空
        handleTrash() {
            this.$store.dispatch('clearHistory')
        },
        handleAdd(item) {
            this.model1.keyword = item;
            this.queryParams.nameKeyword = this.model1.keyword;
            this.getGoodsList();
        },
        goToDetail(item) {
            setTimeout(() => {
                // 记录来源页面
                localStorage.setItem('fromPage', this.$page.route);
                this.$tab.navigateTo(`/pages/details/index?id=${item.goodsId}`)
            }, 500);
        }
    }
}
</script>

<style lang="scss" scoped>
// 搜索框样式
.search-container {
    width: 100%;
    padding: 15px 20rpx 22rpx;

    .search-box {
        flex: 1;
        height: 68rpx;
        border-radius: 35rpx;
        padding-left: 8px;
        background: #fff;

        .formBox {
            width: 100%;
            height: 68rpx;
            display: flex;
            align-items: center;

            ::v-deep .u-form {
                width: 95% !important;
            }

            ::v-deep .u-form-item {
                width: 100% !important;
                height: 62rpx;
                line-height: 68rpx;
            }

            ::v-deep .u-form-item__body {
                padding: 0 !important;
                padding-top: 1px !important;
                height: 62rpx;
            }
        }

        .righticon {
            width: 105rpx;
            height: 68rpx;
            line-height: 68rpx;
            text-align: center;
            color: #fff;
            background-color: #FF6500;
            font-size: 28rpx;
            border-radius: 0 30rpx 30rpx 0;
        }
    }

    // 历史记录
    .records-box {
        width: 100%;

        .title {
            display: flex;
            justify-content: space-between;
            margin-top: 42rpx;
            font-weight: bold;

            u-icon {}
        }

        .list {
            width: 100%;
            margin-top: 15px;
            flex-wrap: wrap;

            .tagItem {
                // width: 145rpx;
                height: 60rpx;
                padding: 0 8px;
                text-align: center;
                line-height: 60rpx;
                background: #FFFFFF;
                border-radius: 15rpx;
                color: #333333;
                margin-left: 10px;
                margin-bottom: 15rpx;
            }
        }
    }

    // 搜索列表
    .content-box {
        margin-top: 15px;

        .listItem {
            width: 100%;
            height: 219rpx;
            padding: 0 20rpx;
            background-color: #FFFFFF;
            display: flex;
            align-items: center;
            border-radius: 20rpx;
            margin-top: 22rpx;

            .image {
                width: 190rpx;
                height: 190rpx;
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
                height: 160rpx;
                margin-left: 40rpx;
                display: flex;
                flex-direction: column;
                justify-content: space-between;

                .title {
                    color: #333;
                    font-weight: bold;
                    font-size: 30rpx;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    /* 控制最大显示行数为2行 */
                    -webkit-box-orient: vertical;
                    word-break: break-all;
                    /* 追加这一行代码以确保文本正确换行 */
                }

                .time {
                    color: #999;
                    font-size: 24rpx;
                }

                .count {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;

                    .point {
                        font-weight: 500;
                        font-size: 35Rpx;
                        color: #FF2425;
                    }

                    .saleCount {
                        font-weight: 300;
                        font-size: 22Rpx;
                        color: #888888;
                    }
                }
            }
        }
    }

    // 暂无数据
    .noData {
        width: 710rpx;
        height: 659.8rpx;
        background-color: #fff;
        margin-top: 22rpx;
        border-radius: 20rpx;

        image {
            width: 297.8rpx;
            height: 247rpx;
        }

        .noData-tip {
            font-size: 33rpx;
            color: #929292;
            margin-top: 57rpx;
        }

        .noData-btn {
            width: 289.4rpx;
            height: 73.7rpx;
            margin-top: 31rpx;
            line-height: 73.7rpx;
            color: #fff;
            border-radius: 40rpx;
            text-align: center;
            background-image: linear-gradient(45deg, #fd9404, #ff0000);
        }
    }

}
</style>
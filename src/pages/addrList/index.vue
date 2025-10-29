<template>
    <view class="address-list-container">
        <view class="title-box">
            <Header leftIconColor="#333" @back="handleBack">
                <view class="pageTitle">我的地址</view>
            </Header>
        </view>
        <!-- 地址列表项 -->
        <view class="address-list">
            <view class="address-item " v-for="(item, index) in addressList" :key="index">
                <view class="address-info flex align-center" @click="selectAddr(item)">
                    <view class="left">
                        <text class="name-phone">{{ item.receiverName }}，{{ item.phoneNumber }}</text>
                        <text class="address-detail">{{ item.province }}{{ item.city }}{{ item.district }}{{
                            item.detailedAddress }}</text>
                    </view>
                    <!-- <view class="rightIcon flex justify-center">
                    <image src="/static/images/duigou.png" v-if="item.isDefault">
                    </image>
                </view> -->
                </view>
                <view class="address-actions flex align-center justify-between">
                    <view class="default-tag flex align-center">
                        <view class="checkImg" @click="checkChange(item)">
                            <image class="checkImg" src="/static/images/checked.png" v-if="item.isDefault">
                            </image>
                            <image class="checkImg" src="/static/images/nocheck.png" v-else>
                            </image>
                        </view>
                        <view class="default-text">
                            <text class="text1" v-if="item.isDefault">已默认</text>
                            <text class="text2" v-else @click="setDefaultAddr(item)">设为默认</text>
                        </view>
                    </view>
                    <view class="actions flex align-center">
                        <view class="button" text="" :plain="true" @click="handleDelete(item.id)">删除</view>
                        <view class="button" @click="handleCopy(item)">复制</view>
                        <view class="button" @click="handleModify(item)">修改</view>
                    </view>
                </view>
            </view>
        </view>

        <view class="nodata" v-show="addressList && addressList.length == 0">暂无数据</view>

        <!-- 新增收货地址按钮 -->
        <view class="add-address-btn">
            <button class="default-btn" @click="goAddAddress">新增收货地址</button>
        </view>
    </view>
</template>

<script>
import UserAPI from '@/api/system/user.js'
export default {
    data() {
        return {
            checked: false,
            addressList: [],
            type: 0, // 0: 其他入口，1: 钻则地址入口
        };
    },
    onShow() {
        // 获取用户地址
        this.getAddressesList();
    },
    onLoad(options) {
        console.log(options, '---');
        this.type = options.type;
    },
    methods: {
        getAddressesList() {
            UserAPI.getAddresses().then(res => {
                console.log(res, 'res');
                this.addressList = res.data;
            });
        },
        // 删除地址
        handleDelete(id) {
            uni.showModal({
                title: '提示',
                content: '确定删除该地址吗？',
                success: (res) => {
                    if (res.confirm) {
                        this.handleDelAddr(id);
                    }
                }
            });
        },
        // 删除地址api
        handleDelAddr(id) {
            UserAPI.delAddrById(id).then(res => {
                uni.showToast({
                    title: '删除成功',
                    icon: 'none'
                });
                this.getAddressesList();
            });
        },
        // 复制地址
        handleCopy(item) {
            uni.setClipboardData({
                data: item.province + item.city + item.district + item.detailedAddress,
                success: () => {
                    uni.showToast({
                        title: '地址已复制',
                        icon: 'none'
                    });
                }
            });
        },
        // 修改地址（可跳转到修改页面，这里简单示例）
        handleModify(item) {
            uni.navigateTo({
                url: `/pages/newAddr/index?id=${item.id}`
            });
        },

        // 新增地址（跳转到新增页面）
        goAddAddress() {
            uni.navigateTo({
                url: '/pages/newAddr/index'
            });
        },
        checkChange(item) {
            console.log(item, 'item');
            this.setDefaultAddr(item);
        },
        // 设置默认地址
        setDefaultAddr(item) {
            UserAPI.setDefaultAddr(item.id).then(res => {
                uni.showToast({
                    title: '已设为默认地址',
                    icon: 'none'
                });
                this.getAddressesList();
            });
        },
        // 选择/修改地址
        selectAddr(item) {
            // 存储当前用户选择的地址
            localStorage.setItem('selectedAddr', JSON.stringify(item));
            if (this.type) {
                uni.navigateBack({
                    delta: 1 // 返回上一页
                })
            }
        },
        handleBack() {
            uni.navigateBack({
                delta: 1 // 返回上一页
            })
        },
    }
};
</script>

<style scoped lang="scss">
.address-list-container {
    background-color: #F5F5F5;
    position: relative;

    .title-box {
        padding: 5px 8px;

        // background-color: #fff;
        .pageTitle {
            text-align: center;
            font-size: 35rpx;
            margin-left: -20rpx;
            color: #313131;
        }
    }

    .nodata {
        height: 100vh;
        text-align: center;
        padding-top: 200px;
        color: #333;
    }

    .address-list {
        padding-bottom: 80px;

        .address-item {
            width: 100%;
            height: 281rpx;
            background: #FFFFFF;
            margin-top: 20rpx;
            // padding: 30rpx;
            box-sizing: border-box;

            .address-info {
                height: 193rpx;
                padding: 34rpx;
                flex: 1;
                border-bottom: 1px solid #EEEEEE;
                padding-bottom: 34rpx;

                .left {
                    flex: 1;

                    .name-phone {
                        font-size: 28rpx;
                        color: #333333;
                        margin-bottom: 29rpx;
                        display: block;
                    }

                    .address-detail {
                        font-size: 28rpx;
                        color: #333333;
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


                .rightIcon {
                    width: 50rpx;
                    height: 31rpx;

                    image {
                        width: 38rpx;
                        height: 100%;
                    }
                }
            }

            .default-tag {
                font-size: 28rpx;
                margin-bottom: 10rpx;

                .checkImg {
                    width: 31rpx;
                    height: 31rpx;
                    margin-right: 5px;

                    image {
                        width: 100%;
                        height: 100%;
                    }
                }

                .default-text {
                    font-size: 28rpx;
                    color: #DD2F25;

                    .text1 {
                        color: #DD2F25;
                    }

                    .text2 {
                        color: #8F8F8F;
                    }
                }
            }

            .address-actions {
                width: 100%;
                height: 86rpx;
                // margin-top: 26rpx;
                padding: 26rpx 34rpx;

                .actions {
                    .button {
                        width: 88rpx;
                        height: 48rpx;
                        border-radius: 8rpx;
                        border: 1px solid #C6C6C6;
                        text-align: center;
                        font-size: 28rpx;
                        color: #353739;
                        margin-left: 19rpx;
                    }
                }

                .action-btn,
                .default-btn {
                    margin-bottom: 10rpx;
                    padding: 10rpx 20rpx;
                    font-size: 26rpx;
                    border-radius: 8rpx;
                }

                .action-btn {
                    background-color: #f5f5f5;
                    color: #333;
                }

                .default-btn {
                    background-color: #ff4d4f;
                    color: #fff;
                }
            }
        }
    }


    .add-address-btn {
        width: 100%;
        position: fixed;
        bottom: 50rpx;
        display: flex;
        justify-content: center;
        box-sizing: border-box;


        button {
            width: 710rpx;
            height: 80rpx;
            background: linear-gradient(to right, #fc692f 20%, #ff2317);
            color: #fff;
            font-size: 32rpx;
            border-radius: 20rpx;
        }
    }

}
</style>
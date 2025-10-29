<template>
    <view class="comp_box">
        <view class="title-box">
            <Header leftIconColor="#333" @back="handleBack">
                <view class="pageTitle">平台投诉</view>
            </Header>
        </view>
        <view class="comp-item flex align-center" v-for="(item, index) in list" :key="index">
            <view class="comp-left" @click="goToDetail(item)">
                <text class="title">{{ item.title }}</text>
                <view class="desc">{{ item.desc }}</view>
            </view>
            <view class="comp-icon">
                <u-icon size="12" color="#9E9E9E" name="arrow-right"></u-icon>
            </view>
        </view>
        <view class="add-comp-btn">
            <button class="default-btn" @click="goToList">投诉记录</button>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            showFlag: false,
            list: [{
                id: 0,
                title: '发货问题',
                desc: '超时未发货/少发/错发/虚假发货等',
            }, {
                id: 1,
                title: '商品问题',
                desc: '描述不符/商品破损/质量问题等',
            }, {
                id: 2,
                title: '客服问题',
                desc: '超时不回复/不处理/态度异常等',
            }, {
                id: 3,
                title: '其它问题',
                desc: '平台举报/商城体验等',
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
        handleEvent() {
            this.$emit('event');
        },
        handleExit() {
            console.log('999');

            this.$emit('exit');
        },
        goToDetail(item) {
            this.$tab.navigateTo(`/pages/addComplaint/index?id=${item.id}`)
        },
        goToList(item) {
            this.$tab.navigateTo(`/pages/complaintList/index`)
        },
        handleBack() {
            this.$tab.switchTab(`/pages/mine/index`)
        },
    }
}
</script>

<style lang="scss" scoped>
.title-box {
        // background-color: #fff;
        padding: 5px 8px;
        .pageTitle {
            text-align: center;
            font-size: 30rpx;
            margin-left: -20rpx;
            color: #313131;
        }
    }
.comp_box {
    width: 100%;
    height: 100vh;
    z-index: 999; // 确保在其他内容之上
    box-sizing: border-box;
    padding: 0 20rpx;
    position: relative;

    .comp-item {
        width: 100%;
        height: 161rpx;
        display: flex;
        // padding-bottom: 20rpx;
        background: #fff;
        border-radius: 30rpx;
        margin-top: 20rpx;
        padding: 26rpx 39rpx;

        .comp-left {
            width: 100%;

            .title {
                font-weight: bold;
                font-size: 33rpx;
                color: #444444;
            }

            .desc {
                font-size: 28rpx;
                color: #999999;
                margin-top: 25rpx;
            }
        }

        .comp-icon {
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

    .add-comp-btn {
        width: 100%;
        position: absolute;
        bottom: 50rpx;
        left: -5rpx;
        display: flex;
        justify-content: center;
        box-sizing: border-box;

        button {
            width: 604rpx;
            height: 86rpx;
            line-height: 86rpx;
            background: #27aa5c;
            color: #fff;
            font-size: 32rpx;
            border-radius: 20rpx;
        }
    }

}
</style>
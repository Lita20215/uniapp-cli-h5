<template>
    <view class="comp_box">
        <view class="comp-item flex align-center justify-between">
            <view class="title">投诉原因：</view>
            <view class="comp-value">
                {{detailInfo.title}}
            </view>
        </view>
        <view class="comp-item flex align-center justify-between">
            <view class="title">手机号：</view>
            <view class="comp-value">
                {{detailInfo.contactPhone}}
            </view>
        </view>
        <view class="comp-item flex align-center justify-between">
            <view class="title">订单编号：</view>
            <view class="comp-value">
                {{detailInfo.contactName}}
            </view>
        </view>
        <view class="comp-item flex align-center justify-between">
            <view class="title">投诉时间：</view>
            <view class="comp-value">
                {{detailInfo.complaintTime}}
            </view>
        </view>
        <view class="comp-item flex align-center justify-between">
            <view class="title">处理状态：</view>
            <view class="comp-value">
                {{ detailInfo.isProcessed ? '已处理' : '处理中' }}
            </view>
        </view>
        <view class="comp-item flex align-center justify-between">
            <view class="title">问题描述：</view>
            <view class="comp-value">
                {{detailInfo.content}}
            </view>
        </view>
    </view>
</template>

<script>
import ComplAPI from '@/api/system/complaint.js'

export default {
    data() {
        return {
            detailInfo:{},
        }
    },
    
    onLoad(options) {
        this.getComplaDetails(options.id);
    },
    methods: {
        getComplaDetails(id) {
            ComplAPI.getComplDetail(id).then(res => {
                this.detailInfo = res.data;
            })
        },
    }
}
</script>

<style lang="scss" scoped>
.comp_box {
    width: 100%;
    height: 100vh;
    z-index: 999; // 确保在其他内容之上
    box-sizing: border-box;
    padding: 0 20rpx;
    position: relative;

    .comp-item {
        width: 100%;
        background: #fff;
        border-radius: 15rpx;
        margin-top: 20rpx;
        padding: 26rpx 39rpx;

            .title {
                width: 140px;
                font-size: 30rpx;
                color: #444444;
            }

        .comp-value {
            flex: 1;
            font-size: 26rpx;
            color: #666666;
            text-align: right;
        }
    }


}
</style>
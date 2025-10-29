<template>
    <view class="complate-list">
        <u-list height="" @scrolltolower="scrolltolower" v-if="list&&list.length">
            <u-list-item class="list-box" v-for="(item, index) in list" :key="index">
                <view class="order-item flex justify-between" @click="goToDetail(item)">
                    <view class="label">投诉原因</view>
                    <view class="value">{{ item.title }}</view>
                </view>
                <view class="order-item flex justify-between" @click="goToDetail(item)">
                    <view class="label">处理状态</view>
                    <view class="value status">{{ item.isProcessed ? '已处理' : '处理中' }} </view>
                </view>
                <view class="order-item flex justify-between" @click="goToDetail(item)">
                    <view class="label">投诉时间</view>
                    <view class="value">{{ item.complaintTime }}</view>
                </view>
            </u-list-item>
        </u-list>
        <NoData v-if="list&&list.length==0"></NoData>
    </view>
</template>

<script>
import ComplAPI from '@/api/system/complaint.js'
export default {
    data() {
        return {
            list: [],
            queryParams: {
                page: 1,
                pageSize: 10
            },
        }
    },
    components: {
    },
    onShow() {
        this.getComplaList();
    },
    methods: {
        getComplaList() {
            ComplAPI.getComplList().then(res => {
                if (res.data?.items && res.data?.items.length) {
                    // 加载更多
                    if (this.queryParams.page > 1) {
                        this.list = this.list.concat(res.data.items)
                    } else {
                        this.list = res.data.items;
                    }
                }
            })
        },
        scrolltolower(e) {
            this.loadmore();
        },
        // 触底加载更多
        loadmore() {
            this.queryParams.page += 1;
            this.getComplaList();
        },
        goToDetail(item) {
            this.$tab.navigateTo(`/pages/complaintDetail/index?id=${item.id}`)
        }
    }
}
</script>

<style lang="scss" scoped>
.complate-list {
    width: 100%;
    height: 100vh;
    padding: 20rpx;
    background-color: #f5f5f5;

    .list-box {
        background-color: #fff;
        padding: 20rpx;
        border-radius: 15rpx;
        margin-top: 20rpx;

        .order-item {
            font-size: 30rpx;
            color: #444444;
            padding: 20rpx 0;

            .status {
                color: #FF4143;
            }
        }
    }
}
</style>
<template>
    <view class="guess_like_list">
        <view class="title flex align-center justify-center">
            <view class="line"></view>
            <text>{{title}}</text>
            <view class="line"></view>
        </view>
        <view class="list-content">
            <view class="list">
                <u-list height="calc(100vh - 420rpx);" @scrolltolower="scrolltolower">
                    <ScrollList :list="indexList" @goToDetail="goToDetail"></ScrollList>
                </u-list>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
        }
    },

    computed: {
    },
    props: {
        title: {
            type: String,
            default: '猜你喜欢'
        },
        indexList: {
            type: Array,
            default: () => []
        }
    },

    methods: {
        goToDetail(item) {
            this.$emit('goToDetail', item)
        }
    }
}
</script>

<style lang="scss" scoped>
// 猜你喜欢
.guess_like_list {
    .title {
        width: 100%;
        height: 92rpx;
        font-weight: bold;
        font-size: 33rpx;
        color: #333333;

        .line {
            width: 31rpx;
            height: 3rpx;
            border: 1px solid #999999;
            opacity: 0.5;
        }

        text {
            padding: 0 10px;
        }
    }

    // 列表样式
    .list-content {
        width: 100%;
        // padding: 0px 20rpx 0;
        box-sizing: border-box;
        .list {
            width: 100%;
            padding-bottom: 100px;
        }
    }
}
</style>
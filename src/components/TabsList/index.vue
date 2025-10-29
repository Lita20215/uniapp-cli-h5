<template>
    <view class="tabs_list flex align-center" >
        <u-tabs class="tabs" :current="currentVal" :style="{ width: width }" :list="list" lineColor="#FF6500" lineWidth="40rpx" :activeStyle="{
            color: '#333333',
            fontWeight: 'bold',
            transform: 'scale(1.05)'
        }" :itemStyle="{
                minWidth: '150rpx',
                height: '91rpx',
            }" @click="tabClick"></u-tabs>
            <slot></slot>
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
        list: {
            type: [Array],
            default: []
        },
        width: {
            type: [String],
            default: '100%'
        },
        currentVal: {
            type: [Number],
            default: 0
        },
    },
    watch: {
        currentVal(value) {
            console.log(value,'value');
        },
    },
    onLoad(options) {
        console.log(options, '---');

    },
    methods: {
        tabClick(obj) {
            this.$emit('tabClick', obj);
        }
    }
}
</script>

<style lang="scss" scoped>
.tabs_list {
    width: 100%;
    position: relative;
    padding: 0 5px;
    .tabs {
        width: 100%;
    }
    
}
</style>
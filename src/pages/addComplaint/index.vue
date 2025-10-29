<template>
    <view class="comp_box">
        <view class="comp-item">
            <view class="label">投诉原因(必填)</view>
            <view class="tag_box">
                <view class="tagName" @click="selIdx = index" v-for="(item, index) in tabs" :key="index"
                    :class="{ tagActive: selIdx == index ? true : '' }">{{ item.name }}</view>
            </view>
        </view>

        <view class="comp-item">
            <view class="label">问题描述(必填)</view>
            <view class="textarea">
                <u--textarea v-model="form.content" placeholder="请输入投诉内容 0/500字" height="130" maxlength="500"
                    count></u--textarea>
            </view>
        </view>

        <u--form labelPosition="left" :model="form" ref="uForm" labelWidth="120px">
            <u-form-item prop="contactPhone" borderBottom ref="item2">
                <text slot="label" class="label">
                    手机号(必填)
                </text>
                <u--input maxlength="11" v-model="form.contactPhone" border="none" placeholder="请输入收件人手机号"></u--input>
            </u-form-item>
            <u-form-item prop="contactName" borderBottom ref="item3">
                <text slot="label" class="label">
                    订单编号(选填)
                </text>
                <u--input maxlength="30" v-model="form.contactName" border="none" placeholder="可在订单详情页复制订单编号"></u--input>
            </u-form-item>
        </u--form>
        <view class="add-comp-btn">
            <button class="default-btn" @click="handleSubmit">提交</button>
        </view>
    </view>
</template>

<script>
import ComplAPI from '@/api/system/complaint.js'
import {
  checkMobile
} from '@/utils/formatValue'
export default {
    data() {
        return {
            selIdx: 0,
            tabs: [],
            tabsAll: [
                // 发货问题
                [{
                    id: '0',
                    name: '超时未发货'
                },
                {
                    id: '1',
                    name: '少发'
                }, {
                    id: '2',
                    name: '错发'
                }, {
                    id: '3',
                    name: '虚假发货'
                }],// 商品问题
                [{
                    id: '0',
                    name: '描述不符'
                },
                {
                    id: '1',
                    name: '商品破损'
                }, {
                    id: '2',
                    name: '质量问题'
                }],
                // 客服问题
                [{
                    id: '0',
                    name: '超时不回复'
                },
                {
                    id: '1',
                    name: '不处理'
                }, {
                    id: '2',
                    name: '态度异常'
                }],
                // 其他问题
                [{
                    id: '0',
                    name: '平台举报'
                },
                {
                    id: '1',
                    name: '其他问题'
                }]
            ],
            showFlag: false,
            form: {
                title: '',
                content: '',
                contactName: '',
                contactPhone: '',
            },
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
    onLoad(options) {
        console.log(options, '---');
        this.tabs = this.tabsAll[options.id];

    },
    onShow() {
    },
    methods: {
        handleSubmit() {
            if (!this.form.content) {
                this.$modal.showToast("请输入问题描述");
                return;
            }
            if (!checkMobile(this.form.contactPhone)) {
                this.$modal.showToast("请输入正确的手机号");
                return;
            }
            this.form.title = this.tabs[this.selIdx].name;
            ComplAPI.createComplaints(this.form).then(res => {
                if (res.code == 200 && res.data) {
                    this.$modal.showToast({ title: '提交成功', icon: 'none' });
                } else {
                    this.$modal.showToast({ title: res.message, icon: 'none' });
                }
                setTimeout(() => {
                    uni.navigateBack({
                    delta: 1 // 返回上一页
                })
                }, 1000);
                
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
        padding: 26rpx 20rpx;

        .label {
            width: 140px;
            font-size: 30rpx;
            color: #000000;
        }

        // 标签弹框
        .tag_box {
            width: 100%;
            background: #fff;
            display: flex;
            // justify-content: space-between;
            flex-wrap: wrap;
            border-radius: 20px;
            margin-top: 31rpx;

            .tagName {
                width: 211rpx;
                height: 72rpx;
                line-height: 72rpx;
                text-align: center;
                color: #545454;
                border: 1px solid #CACACA;
                border-radius: 15rpx;
                margin-bottom: 19rpx;
                font-size: 28rpx;
                margin-right: 18rpx;
            }
            .tagName:nth-child(3){
                margin-right: 0;
            }
            .tagName:nth-child(6){
                margin-right: 0;
            }

            .tagActive {
                border: 1px solid #FF6500;
                color: #FF6500;
            }
        }


        .textarea {
            font-size: 26rpx;
            color: #848484;
            margin-top: 31rpx;
            width: 100%;
            height: 269rpx;
            // border: 1px solid #D0D0D0;
        }

        .u-textarea {

            width: 100%;
            height: 100%;
            border-radius: 15rpx;
        }
    }

    .u-form {
        background-color: #fff;
        padding: 0 22rpx 0;
        border-radius: 15rpx;
        margin-top: 20rpx;

        .u-form-item {
            height: 94rpx;
        }

        .label {
            width: 230rpx;
            font-weight: 400;
            font-size: 30rpx;
            color: #000000;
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
            background: #27aa5c;
            color: #fff;
            font-size: 32rpx;
            border-radius: 20rpx;
        }
    }

}
</style>
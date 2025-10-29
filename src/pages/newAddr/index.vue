<template>
    <view class="address-container">
        <!-- <view class="title-box">
            <Header leftIconColor="#333">
                <view class="pageTitle">收货地址</view>
            </Header>
        </view> -->
        <view class="form-box">
            <u--form labelPosition="left" :model="form" :rules="rules" ref="uForm" labelWidth="100px">
                <u-form-item label="收货人" :required="true" prop="receiverName" borderBottom ref="item1">
                    <u--input maxlength="20" v-model="form.receiverName" border="none"
                        placeholder="请输入收货人姓名"></u--input>
                </u-form-item>
                <u-form-item label="手机号" :required="true" prop="phoneNumber" borderBottom ref="item1">
                    <u--input maxlength="11" v-model="form.phoneNumber" border="none" placeholder="请输入手机号"></u--input>
                </u-form-item>
                <u-form-item label="省市区" :required="true" prop="province" borderBottom ref="item1">
                    <u--input v-model="selectedValue" disabledColor="#ffffff" placeholder="请选择省市区" border="none"
                        @focus="selectAddr"></u--input>
                    <u-icon slot="right" name="arrow-right" @click="selectAddr"></u-icon>
                </u-form-item>
                <u-form-item label="详细地址" :required="true" prop="detailedAddress" borderBottom ref="item1">
                    <u--input maxlength="50" v-model="form.detailedAddress" border="none"
                        placeholder="请填写详细地址"></u--input>
                </u-form-item>
                <u-form-item label="设为默认地址" prop="setAsDefault" ref="item1">
                    <view class="" style="width:100%;">
                        <u-switch v-model="form.setAsDefault" activeColor="#27aa5c" size="20"
                            style="float: right;"></u-switch>
                    </view>
                </u-form-item>
            </u--form>
        </view>
        <!-- 新增收货地址按钮 -->
        <view class="add-address-btn">
            <button class="default-btn" @click="handleSave">保存</button>
        </view>

        <!-- 选择省市区 -->
        <view class="picker-container">
            <u-picker title="选择地区" style="border-radius: 30rpx;" keyName="name" :show="show" ref="uPicker"
                :columns="columns" @cancel="show = false" @confirm="confirm" @change="changeHandler"></u-picker>
        </view>

    </view>
</template>

<script>
import UserAPI from '@/api/system/user.js'
export default {
    data() {
        return {
            show: false,
            columns: [
                [{ id: '10010', name: '测定' }], [], []
            ],
            provice: [],
            type:'',
            selectedValue: '', //被选择后的省市区地址
            form: {
                receiverName: '',
                phoneNumber: '',
                province: '',
                city: '',
                district: '',
                detailedAddress: '',
                setAsDefault: true
            },
            rules: {
                'receiverName': {
                    type: 'string',
                    required: true,
                    message: '请输入收货人姓名',
                    trigger: ['blur', 'change']
                },
                'phoneNumber': [{
                    type: 'string',
                    max: 11,
                    required: true,
                    message: '请输入手机号',
                    trigger: ['blur', 'change']
                },
                {
                    validator: (rule, value, callback) => {
                        // uni.$u.test.mobile()就是返回true或者false的
                        return uni.$u.test.mobile(value);
                    },
                    message: '手机号码不正确',
                    trigger: ['change', 'blur'],
                }],
                'province': {
                    type: 'string',
                    required: true,
                    message: '选择省市区',
                    trigger: ['blur', 'change']
                },
                'detailedAddress': {
                    type: 'string',
                    required: true,
                    message: '请填写详细地址',
                    trigger: ['blur', 'change']
                },
            },
        };
    },
    mounted() {
        this.getProvinceList(1);
    },
    onLoad(options) {
        console.log(options, 'options');
        if (options.id) {
            this.addressBelong(options.id);
        }
        if (options.type) {
            this.type = options.type;
        }

    },
    methods: {
        // 获取省列表
        getProvinceList() {
            UserAPI.getProvincesAll().then((res) => {
                this.columns.splice(0, 1, res.data);
                this.getCityById(res.data && res.data[0]?.id)
            })
        },
        // 获取城市列表
        getCityById(provinceId,type) {
            UserAPI.getCityById(provinceId).then((res) => {
                this.columns.splice(1, 1, res.data);
                console.log(type,'type');
                if (!type) {
                    this.getAraeById(res.data && res.data[0]?.id)
                }
            })
        },
        // 获取区域列表
        getAraeById(cityId) {
            UserAPI.getAraeById(cityId).then((res) => {
                this.columns.splice(2, 1, res.data);
            })
        },
        // 详细地址
        addressBelong(id) {
            UserAPI.getAddrDetailById(id).then((res) => {
                this.form.detailedAddress = res.data.detailedAddress;
                this.form.district = res.data.district;
                this.form.city = res.data.city;
                this.form.province = res.data.province;
                this.form.setAsDefault = res.data.isDefault;
                this.form.id = res.data.id;
                this.form.receiverName = res.data.receiverName;
                this.form.phoneNumber = res.data.phoneNumber;
                this.selectedValue = this.form.province + '/' + this.form.city + '/' + this.form.district;
            })
        },

        changeHandler(e) {
            console.log('eee', e);
            const {
                columnIndex,
                value,
                values, // values为当前变化列的数组内容
                index,
            } = e

            this.getCityById(value && value[0]?.id, 2);
            this.getAraeById(value && value[1]?.id);
        },
        // 回调参数为包含columnIndex、value、values
        confirm(e) {
            console.log('confirm', e)
            const {
                value,
                values, // values为当前变化列的数组内容
            } = e
            this.form.province = value[0] && value[0]?.name;
            this.form.city = value[1] && value[1]?.name;
            this.form.district = value[2] && value[2]?.name;
            this.selectedValue = value[0]?.name + '/' + value[1]?.name + '/' + value[2]?.name;
            this.show = false
            console.log(this.form, ' this.form');

        },
        // 新增地址
        addAddress() {
            UserAPI.createAddresses({
                ...this.form,
            }).then(res => {
                console.log(res, 'res');
                setTimeout(() => {
                    uni.navigateBack({
                        delta: 1 // 返回上一页
                    })
                }, 1000)
            });
        },
        // 修改地址
        editAddress() {
            UserAPI.updateAddr(this.form.id, {
                ...this.form,
            }).then(res => {
                console.log(res, 'res');
                setTimeout(() => {
                    uni.navigateBack({
                        delta: 1 // 返回上一页
                    })
                }, 1000)
            });
        },
        // 保存
        handleSave() {
            this.$refs.uForm.validate().then(res => {
                if (this.form.id) {// 修改
                    this.editAddress();
                } else { // 新增
                    this.addAddress();
                }
            }).catch(errors => {
            })
        },
        checkChange(item) {
            // this.checked = !this.checked
            item.isDefault = !item.isDefault
        },
        // 选择地址
        selectAddr() {
            this.show = true
        }
    }
};
</script>

<style scoped lang="scss">
.address-container {
    .add-address-btn {
        width: 100%;
        position: absolute;
        bottom: 50rpx;
        display: flex;
        justify-content: center;
        padding: 21rpx;
        box-sizing: border-box;

        button {
            width: 710rpx;
            height: 80rpx;
            background: linear-gradient(to right, #ff8a00, #ff3b30);
            color: #fff;
            font-size: 32rpx;
            border-radius: 20rpx;
        }
    }

    .title-box {
        padding: 5px 0px;
        background-color: #fff;

        .pageTitle {
            text-align: center;
            font-size: 35rpx;
            margin-left: -20rpx;
            color: #313131;
        }
    }

    .form-box {
        padding: 22rpx;
        box-sizing: border-box;

        .u-form {
            background-color: #fff;
            padding: 0 22rpx 0;
            border-radius: 20rpx;

            .u-form-item {
                height: 86rpx;
                padding: 0 22rpx 0;
            }
        }
    }

    .u-picker {
        border-radius: 30rpx !important;
    }

    .picker-container {
        ::v-deep .u-popup__content {
            border-radius: 30rpx 30rpx 0 0 !important;
        }
    }

}
</style>
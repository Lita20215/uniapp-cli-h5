// 积分
export function formatPoint(exchangeInfo) {
    if (!exchangeInfo) return '';
    try {
        const arr = exchangeInfo;
        return (Array.isArray(arr) && arr[0]?.point) || '';
    } catch (e) {
        console.error('JSON 解析失败:', e);
        return '';
    }
}
// 产品关键词
export function formatChildValue(attrFormat) {
    if (!attrFormat) return '';
    try {
        const parsed = JSON.parse(attrFormat);
        return (Array.isArray(parsed) && parsed[0]?.attr_child_value_name) || '';
    } catch (e) {
        console.error('JSON 解析失败:', e);
        return '';
    }
}
// 价格
export function formatPrice(skus) {
    if (!skus) return '';
    try {
        const arr1 = skus;
        return (Array.isArray(arr1) && arr1[0]?.price) || '';
    } catch (e) {
        console.error('JSON 解析失败:', e);
        return '';
    }
}
// 已售卖
export function formatNumber(num) {
    if (!num && num !== 0) return '';
    const number = Number(num);
    if (isNaN(number)) return '';

    function floorToFixed(value, decimalPlaces) {
        const factor = Math.pow(10, decimalPlaces);
        return (Math.floor(value * factor) / factor).toFixed(decimalPlaces);
    }

    if (number >= 100000) {
        return floorToFixed(number / 10000, 1) + '万+';
    } else if (number >= 10000) {
        return floorToFixed(number / 10000, 1) + '万+';
    } else if (number >= 1000) {
        return floorToFixed(number / 1000, 1) + '千+';
    } else {
        return number.toString();
    }
}

// 验证手机号合法
export function checkMobile(value) {
    const regMobile = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/;
    if (value.trim() == "" || !regMobile.test(value)) {
      return false;
    }
    return true;
}
  


# Color Sampling Checklist

Every distinct 6-digit hex color literal anywhere in each SVG (attributes, style, gradient stops), checked against tokens/tokens.json swatch. 3-digit shorthand and rgb()/hsl() functions are banned outright. Anti-aliased raster fringe excluded by construction (sampling is done on vector attributes).

## no_activity（暂无活动）
- sampled: #55617A, #5B7FF2, #D8DFE9, #DCE5FB, #DCF1EF, #E09E3C, #ECEFF4, #EEF3FE, #FFFFFF
- out-of-swatch: 0
- banned literals (shorthand/css-func): 0
- verdict: PASS

## no_supply_demand（暂无供需）
- sampled: #2FA8A0, #3D5CD6, #5B7FF2, #A9B4C7, #D8DFE9, #DCF1EF, #ECEFF4, #FFFFFF
- out-of-swatch: 0
- banned literals (shorthand/css-func): 0
- verdict: PASS

## search_empty（搜索无结果）
- sampled: #55617A, #5B7FF2, #D8DFE9, #DCE5FB, #DCF1EF, #ECEFF4, #EEF3FE, #FFFFFF
- out-of-swatch: 0
- banned literals (shorthand/css-func): 0
- verdict: PASS

## network_error（网络错误）
- sampled: #D8DFE9, #D9536A, #ECEFF4, #FBE1E6, #FFFFFF
- out-of-swatch: 0
- banned literals (shorthand/css-func): 0
- verdict: PASS

## load_failed（加载失败）
- sampled: #D8DFE9, #D9536A, #E09E3C, #ECEFF4, #FAEEDC, #FFFFFF
- out-of-swatch: 0
- banned literals (shorthand/css-func): 0
- verdict: PASS

## under_review（审核中）
- sampled: #2E9E5B, #3D5CD6, #D8DFE9, #DCE5FB, #E09E3C, #ECEFF4, #EEF3FE, #FFFFFF
- out-of-swatch: 0
- banned literals (shorthand/css-func): 0
- verdict: PASS

## uncertified（未认证（引导认证））
- sampled: #2FA8A0, #A9B4C7, #D8DFE9, #DCE5FB, #DCF1EF, #E09E3C, #ECEFF4, #EEF3FE, #FFFFFF
- out-of-swatch: 0
- banned literals (shorthand/css-func): 0
- verdict: PASS

## no_messages（暂无消息）
- sampled: #3D5CD6, #55617A, #5B7FF2, #A9B4C7, #D8DFE9, #DCE5FB, #ECEFF4, #EEF3FE, #FFFFFF
- out-of-swatch: 0
- banned literals (shorthand/css-func): 0
- verdict: PASS

## request_submitted（对接请求已提交）
- sampled: #1F8A84, #2E9E5B, #2FA8A0, #A9B4C7, #D8DFE9, #DDF2E6, #ECEFF4, #FFFFFF
- out-of-swatch: 0
- banned literals (shorthand/css-func): 0
- verdict: PASS

## signed_in_success（签到成功）
- sampled: #1F8A84, #2E9E5B, #2FA8A0, #55617A, #5B7FF2, #D8DFE9, #DCE5FB, #DDF2E6, #E09E3C, #ECEFF4, #FFFFFF
- out-of-swatch: 0
- banned literals (shorthand/css-func): 0
- verdict: PASS

swatch size: 19 tokens; total violations: 0
overall: PASS
---
title: Chexinmeng Claim Report
category: Accident & Claims
order: 6
docType: interface
is_active: yes
description: "View a vehicle's claim time, loss parts, and payout information to assist vehicle-condition judgment."
---
# Claims - VehicleClaimData

## Use Cases

- **Pre-transaction verification for used cars**: view a vehicle's claim time, loss parts, and payout information to assist vehicle-condition judgment.
- **Acquisition pricing and quality grading**: incorporate accident severity and repair clues into quoting and inventory management.
- **Insurance claims and risk control**: assist in verifying case information and identifying abnormal payouts and duplicate claims.
- **Customer delivery and dispute handling**: provide records for condition disclosure, contract communication, and after-sales explanation.

## Endpoint

See the cooperation email notification.

## Request Parameters

### Request Method

POST

### Request Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| access_token | String | Yes | Access token |
| vin | String | Yes | Vehicle identification number |

## Response Fields

### Synchronous Response Result

| Field | Type | Description |
| --- | --- | --- |
| ret | integer | Status code; 200 = success, 4xx = client error, 5xx = server error |
| data | object or mixed type | Business data, specified per interface; usually an object |
| msg | string | Message; error description on failure |

```text
{"ret": 200,
    "data": {
        "url": "https://<REPORT_URL>",
        "vin": "1HGBH41JXMN00****"
     },
    "msg": ""
}
// The * characters are shown as correct letters or digits in the actual environment
```

## Error Codes

### Error Code List

| Status Code | Description |
| --- | --- |
| 400 | ret=400, client parameter error or invalid request |
| 404 | ret=404, the interface service does not exist |
| 406 | ret=406, access_token verification failed |
| 407 | ret=407, insufficient app_key permission or unknown application |
| 408 | ret=408, the current user is prohibited or not logged in |
| 414 | ret=414, no data found |
| 500 | Internal server error |

## Report Screenshot

![Full-page screenshot of the Chexinmeng claim report](/chexinmeng-claim-report.png)

> The screenshot is from the Chexinmeng report page; the order number and VIN in the page are masked as displayed.

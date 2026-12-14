---
title: MIIT Product Announcement Database
category: VIN & Model
order: 101
docType: interface
is_active: yes
description: "The automotive product announcement number is the announcement number issued by the Ministry of Industry and Information Technology (MIIT) for automotive products that meet access requirements."
---
# MIIT Product Announcement Database

## Use Cases

- The automotive product announcement number is the announcement number issued by the Ministry of Industry and Information Technology (MIIT) for automotive products that meet access requirements.
- The announcement database usually contains the vehicle model, manufacturer, product name, fuel type, body parameters, engine information, and announcement batch.
- An automotive product must be listed in the MIIT *Announcement of Road Motor Vehicle Manufacturers and Products* before it can be produced, sold, and registered as required.
- Announcement information is continuously updated with new product applications, parameter changes, suspensions, and revocations.

- Vehicle manufacturers use it to confirm product access status and manage model applications and change records.
- Dealers and buyers use it to verify whether a model has a legal basis for sale and registration.
- Logistics, transport, and operating enterprises use it to check operating-fit information such as vehicle type, energy form, and payload.
- Finance, insurance, and used car businesses can use it to assist in identifying model configuration and verifying base vehicle data.
- Industry research institutions can analyze automaker product layouts, NEV model trends, and segment changes based on announcement data.

## Database Field Name Mapping

| English Field Name             | Chinese Name               |
| ----------------------------- | ---------------------------- |
| `id`                          | Auto-increment primary key ID |
| `product_num`                 | Product number |
| `product_id`                  | Product ID |
| `batch_num`                   | Batch |
| `release_date`                | Release date |
| `brand_name`                  | Product trademark |
| `model_code`                  | Vehicle model |
| `car_name`                    | Vehicle name |
| `company_name`                | Enterprise name |
| `legal_person`                | Legal representative |
| `registered_address`          | Registered address |
| `production_address`          | Production address |
| `phone_num`                   | Phone number |
| `directory_num`               | Catalog number |
| `num_directory`               | Catalog sequence number |
| `vehicle_length`              | Length |
| `vehicle_width`               | Width |
| `vehicle_height`              | Height |
| `cargo_van_length`            | Cargo box length |
| `cargo_van_width`             | Cargo box width |
| `cargo_van_height`            | Cargo box height |
| `total_quality`               | Gross weight |
| `rated_quality`               | Rated payload |
| `curb_quality`                | Curb weight |
| `trailer_quality`             | Trailer mass |
| `semi_trailer_saddle_quality` | Semi-trailer fifth-wheel mass |
| `rated_people`                | Rated seating |
| `front_people`                | Front-row passengers |
| `departure_angle`             | Approach/departure angle |
| `after_before_hanging`        | Front/rear overhang |
| `max_speed`                   | Maximum speed |
| `lock_system`                 | Anti-lock braking system (ABS) |
| `axle_load`                   | Axle load |
| `axes_num`                    | Number of axles |
| `wheelbase`                   | Wheelbase |
| `spring_num`                  | Number of leaf springs |
| `tyre_num`                    | Number of tires |
| `tyre_spec`                   | Tire specification |
| `before_wheel_track`          | Front track |
| `after_wheel_track`           | Rear track |
| `chassis_code1`               | Chassis model 1 |
| `chassis_code2`               | Chassis model 2 |
| `chassis_code3`               | Chassis model 3 |
| `chassis_code4`               | Chassis model 4 |
| `chassises`                   | Chassis |
| `chassis_id`                  | Chassis ID |
| `chassis_code`                | Chassis model |
| `chassis_type`                | Chassis category |
| `chassis_name`                | Product name |
| `oil_wear`                    | Fuel consumption |
| `car_reflect_company`         | Retro-reflective marking enterprise |
| `car_reflect_brand`           | Retro-reflective marking trademark |
| `car_reflect_code`            | Retro-reflective marking model |
| `vin`                         | VIN (identification code) |
| `fuel_type`                   | Fuel type |
| `emission_standard`           | Emission standard |
| `chassis_all1`                | Chassis enterprise/type 1 |
| `chassis_all2`                | Chassis enterprise/type 2 |
| `chassis_all3`                | Chassis enterprise/type 3 |
| `chassis_all4`                | Chassis enterprise/type 4 |
| `engine_code`                 | Engine model |
| `engine_company`              | Engine manufacturer |
| `engine_liter`                | Engine displacement |
| `engine_power_kw`             | Engine power (kW) |
| `engine`                      | Engine |
| `picture`                     | Picture |
| `extra_info`                  | Extra information |
| `net_power`                   | Net power (comma-separated) |
| `rated_power`                 | Rated power (comma-separated) |
| `dp`                          | DP |
| `chpgg`                       | CHPGG |
| `company_id`                  | Enterprise ID |
| `chinese_brand`               | Chinese brand |
| `english_brand`               | English brand |
| `produce_model`               | Product model |
| `company_address`             | Enterprise address |
| `contact`                     | Contact |
| `email`                       | Email |
| `fax_number`                  | Fax number |
| `postal_code`                 | Postal code |
| `cab`                         | Cab |
| `transmission_type`           | Transmission type |
| `before_brake`                | Front brake |
| `after_brake`                 | Rear brake |
| `before_operation`            | Front control |
| `after_operation`             | Rear control |
| `start_way`                   | Starting method |
| `chpsc`                       | CHPSC |
| `chp`                         | CHP description |
| `product_level`               | Product category |
| `changed`                     | Change |
| `sign`                        | Marker |
| `cptemp`                      | CPTEMP |
| `emission_levels`             | Emission level |
| `exemption`                   | Inspection exemption |
| `basic`                       | Base |
| `end_exemption`               | Exemption end |
| `exemption_state`             | Exemption description |
| `gid`                         | GID |
| `veer_type`                   | Steering type |
| `parameters_change`           | Parameter change |
| `batch_change`                | Change batch |
| `car_category`                | Vehicle category |
| `is_green`                    | NEV flag |
| `green_type`                  | NEV category |
| `motor_code`                  | Motor model |
| `motor_power`                 | Motor power |
| `driving_condition_method`    | Range (driving-cycle method) |
| `driving_speed_method`        | Range (constant-speed method) |
| `energy_device`               | Energy storage device |
| `plug_in`                     | External charging (plug-in) |
| `product_type`                | Product type |
| `take_quality`                | Payload |
| `engine_brand`                | Engine trademark |
| `electric_consumption_rate`   | Electric motorcycle energy consumption rate |
| `driver_tire_num`             | Number of drive tires |
| `is_checked`                  | Whether checked (0 = not checked, 1 = checked; add if the announcement number is missing) |
| `created_at`                  | Created time |
| `updated_at`                  | Updated time |

## Examples

### Database Data Example

```json
[
    {
        "id": 9595809,
        "product_num": "ZREXR6PA013",
        "product_id": "X9104005",
        "batch_num": 339,
        "release_date": 20201230,
        "brand_name": "福田牌",
        "model_code": "BJ1030V4AV8-32",
        "car_name": "载货汽车",
        "company_name": "北汽福田汽车股份有限公司",
        "legal_person": "",
        "registered_address": "北京市昌平区沙河镇沙阳路",
        "production_address": "山东省诸城市经济开发区福田工业园,湖南省长沙县榔梨镇黄兴路,潍坊高新区樱前街以北高六路以西,山东省诸城市龙源街1号",
        "phone_num": "",
        "directory_num": 9,
        "num_directory": 9,
        "vehicle_length": 55955920,
        "vehicle_width": 1880,
        "vehicle_height": 2060,
        "cargo_van_length": 27003020,
        "cargo_van_width": 1760,
        "cargo_van_height": 360,
        "total_quality": 3490,
        "rated_quality": 1440,
        "curb_quality": 1725,
        "trailer_quality": null,
        "semi_trailer_saddle_quality": null,
        "rated_people": null,
        "front_people": "2+3",
        "departure_angle": "36/22",
        "after_before_hanging": "620/1375,620/1500",
        "max_speed": 110,
        "lock_system": "有",
        "axle_load": "1055/2435",
        "axes_num": null,
        "wheelbase": null,
        "spring_num": null,
        "tyre_num": null,
        "tyre_spec": null,
        "before_wheel_track": null,
        "after_wheel_track": null,
        "chassis_code1": "BJ1030V4AV8-32",
        "chassis_code2": null,
        "chassis_code3": null,
        "chassis_code4": null,
        "chassises": "[\"[{\"engine\":{\"engineCode\":\"DAM16KL\",\"engineCompany\":\"哈尔滨东安汽车动力股份有限公司\",\"engineLiter\":\"1597\",\"enginePowerKw\":\"90\"}}]\"]",
        "chassis_id": null,
        "chassis_code": "BJ1030V4AV8-32",
        "chassis_type": "二类",
        "chassis_name": "载货汽车",
        "oil_wear": 8.7,
        "car_reflect_company": "道明光学股份有限公司,道明光学股份有限公司,道明光学股份有限公司,浙江海川安全防护用品有限公司,诸城万安达消防器材有限公司,3M中国有限公司,诸城万安达消防器材有限公司,",
        "car_reflect_brand": "DM,DM,DM,HCSP,WAD,3M,WAD",
        "car_reflect_code": "DMCT1800,DMCT1000,DM9550,983HCCT-002,WAD-5000,983D,WAD-5001",
        "vin": null,
        "fuel_type": null,
        "emission_standard": null,
        "chassis_all1": "BJ1030V4AV8-32 二类   北汽福田汽车股份有限公司",
        "chassis_all2": null,
        "chassis_all3": null,
        "chassis_all4": null,
        "engine_code": null,
        "engine_company": null,
        "engine_liter": null,
        "engine_power_kw": null,
        "engine": "[{\"engineCode\":\"DAM16KL\",\"engineCompany\":\"哈尔滨东安汽车动力股份有限公司\",\"engineLiter\":\"1597\",\"enginePowerKw\":\"90\"}]",
        "picture": "[\"339/pictures/x91040054.jpg\",\"339/pictures/x91040050.jpg\",\"339/pictures/x91040051.jpg\",\"339/pictures/x91040052.jpg\"]",
        "extra_info": "ABS型号:YF9;ABS生产企业:武汉元丰汽车电控系统有限公司;选装描述:该车型可选装ETC车载装置.选装带不带前雾灯及昼间行车灯,选装带前雾灯不带昼间行车灯,选装货箱风格;发动机/油耗值(L/100km)对应关系为:发动机DAM16KL对应的油耗值为8.7L/100km;",
        "dp": null,
        "chpgg": null,
        "company_id": "GX010002",
        "chinese_brand": "福田牌",
        "english_brand": null,
        "produce_model": "福田牌BJ1030V4AV8-32型载货汽车",
        "company_address": "北京市昌平区沙河镇沙阳路",
        "contact": "",
        "email": "",
        "fax_number": "",
        "postal_code": 102206,
        "cab": null,
        "transmission_type": null,
        "before_brake": null,
        "after_brake": null,
        "before_operation": null,
        "after_operation": null,
        "start_way": null,
        "chpsc": null,
        "chp": null,
        "product_level": 1,
        "changed": null,
        "sign": "X",
        "cptemp": "BJ1030V4AV8-32型载货汽车",
        "emission_levels": null,
        "exemption": null,
        "basic": null,
        "end_exemption": null,
        "exemption_state": null,
        "gid": null,
        "kz": null,
        "veer_type": null,
        "parameters_change": null,
        "batch_change": null,
        "car_category": "货车",
        "is_green": "否",
        "green_type": null,
        "motor_code": "N/A",
        "motor_power": "N/A",
        "driving_condition_method": "N/A",
        "driving_speed_method": "N/A",
        "energy_device": "N/A",
        "plug_in": "N/A",
        "step": "\\N",
        "product_type": null,
        "take_quality": 1.02,
        "engine_brand": null,
        "electric_consumption_rate": null,
        "driver_tire_num": 0,
        "is_checked": 0,
        "created_at": "2021/9/7 10:17",
        "updated_at": "2021/9/7 10:17"
    }
]
```

### Database Data Table Example

The table below uses the same record as the JSON example above, with fields laid out by column for easy viewing and copying in spreadsheet form.

| id | product_num | product_id | batch_num | release_date | brand_name | model_code | car_name | company_name | legal_person | registered_address | production_address | phone_num | directory_num | num_directory | vehicle_length | vehicle_width | vehicle_height | cargo_van_length | cargo_van_width | cargo_van_height | total_quality | rated_quality | curb_quality | trailer_quality | semi_trailer_saddle_quality | rated_people | front_people | departure_angle | after_before_hanging | max_speed | lock_system | axle_load | axes_num | wheelbase | spring_num | tyre_num | tyre_spec | before_wheel_track | after_wheel_track | chassis_code1 | chassis_code2 | chassis_code3 | chassis_code4 | chassises | chassis_id | chassis_code | chassis_type | chassis_name | oil_wear | car_reflect_company | car_reflect_brand | car_reflect_code | vin | fuel_type | emission_standard | chassis_all1 | chassis_all2 | chassis_all3 | chassis_all4 | engine_code | engine_company | engine_liter | engine_power_kw | engine | picture | extra_info | dp | chpgg | company_id | chinese_brand | english_brand | produce_model | company_address | contact | email | fax_number | postal_code | cab | transmission_type | before_brake | after_brake | before_operation | after_operation | start_way | chpsc | chp | product_level | changed | sign | cptemp | emission_levels | exemption | basic | end_exemption | exemption_state | gid | kz | veer_type | parameters_change | batch_change | car_category | is_green | green_type | motor_code | motor_power | driving_condition_method | driving_speed_method | energy_device | plug_in | step | product_type | take_quality | engine_brand | electric_consumption_rate | driver_tire_num | is_checked | created_at | updated_at |
| ---: | --- | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---: | --- | --- | ---: | ---: | --- | --- |
| 9595809 | ZREXR6PA013 | X9104005 | 339 | 20201230 | 福田牌 | BJ1030V4AV8-32 | 载货汽车 | 北汽福田汽车股份有限公司 |  | 北京市昌平区沙河镇沙阳路 | 山东省诸城市经济开发区福田工业园,湖南省长沙县榔梨镇黄兴路,潍坊高新区樱前街以北高六路以西,山东省诸城市龙源街1号 |  | 9 | 9 | 55955920 | 1880 | 2060 | 27003020 | 1760 | 360 | 3490 | 1440 | 1725 | null | null | null | 2+3 | 36/22 | 620/1375,620/1500 | 110 | 有 | 1055/2435 | null | null | null | null | null | null | null | BJ1030V4AV8-32 | null | null | null | ["[{"engine":{"engineCode":"DAM16KL","engineCompany":"哈尔滨东安汽车动力股份有限公司","engineLiter":"1597","enginePowerKw":"90"}}]"] | null | BJ1030V4AV8-32 | 二类 | 载货汽车 | 8.7 | 道明光学股份有限公司,道明光学股份有限公司,道明光学股份有限公司,浙江海川安全防护用品有限公司,诸城万安达消防器材有限公司,3M中国有限公司,诸城万安达消防器材有限公司, | DM,DM,DM,HCSP,WAD,3M,WAD | DMCT1800,DMCT1000,DM9550,983HCCT-002,WAD-5000,983D,WAD-5001 | null | null | null | BJ1030V4AV8-32 二类   北汽福田汽车股份有限公司 | null | null | null | null | null | null | null | [{"engineCode":"DAM16KL","engineCompany":"哈尔滨东安汽车动力股份有限公司","engineLiter":"1597","enginePowerKw":"90"}] | ["339/pictures/x91040054.jpg","339/pictures/x91040050.jpg","339/pictures/x91040051.jpg","339/pictures/x91040052.jpg"] | ABS型号:YF9;ABS生产企业:武汉元丰汽车电控系统有限公司;选装描述:该车型可选装ETC车载装置.选装带不带前雾灯及昼间行车灯,选装带前雾灯不带昼间行车灯,选装货箱风格;发动机/油耗值(L/100km)对应关系为:发动机DAM16KL对应的油耗值为8.7L/100km; | null | null | GX010002 | 福田牌 | null | 福田牌BJ1030V4AV8-32型载货汽车 | 北京市昌平区沙河镇沙阳路 |  |  |  | 102206 | null | null | null | null | null | null | null | null | null | 1 | null | X | BJ1030V4AV8-32型载货汽车 | null | null | null | null | null | null | null | null | null | null | 货车 | 否 | null | N/A | N/A | N/A | N/A | N/A | N/A | \N | null | 1.02 | null | null | 0 | 0 | 2021/9/7 10:17 | 2021/9/7 10:17 |

'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "50e15866c3e033baa797456017ee9bbb",
"version.json": "f7dd66905030dd5ed5d5d5a31174aa91",
"splash/img/light-background.png": "ad0eb2e8b69a9605b93c7065d6bb0d86",
"splash/img/image_used.png": "bd3dd0f6d39d9ff45848bde73a1cb75d",
"index.html": "6855132b0ac570ef64cc38d66d988697",
"/": "6855132b0ac570ef64cc38d66d988697",
"main.dart.js": "e5e136379e0a957d7c513a37942a442c",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"main.dart.wasm.map": "9553eb6395ab11de05b38b574b5b7093",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"main.dart.mjs": "4008de4e38de0141f3ae1eb9c82c6157",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"manifest.json": "cb82ee4a023ac2263516deaeae948db9",
"loading.html": "1a908fd82d9819ced5a2a4d5c5caaba4",
"main.dart.wasm": "49b8bf7f7f4c7f2b4953e76e50e03225",
"assets/AssetManifest.json": "2a8130dfc065733e1362542a2c2ede4c",
"assets/NOTICES": "0fe87388ebbb3bd64f2c71d05d68f0eb",
"assets/FontManifest.json": "ac10f259c5d63a552a06579748ceda6f",
"assets/AssetManifest.bin.json": "3082874f3ca83166174b990b0f22b51a",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/flutter_inappwebview_web/assets/web/web_support.js": "509ae636cfdd93e49b5a6eaf0f06d79f",
"assets/packages/fluttertoast/assets/toastify.js": "56e2c9cedd97f10e7e5f1cebd85d53e3",
"assets/packages/fluttertoast/assets/toastify.css": "a85675050054f179444bc5ad70ffc635",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.css": "5a8d0222407e388155d7d1395a75d5b9",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.html": "16911fcc170c8af1c5457940bd0bf055",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin": "8ab642a829f170d877b7a5ea906ca374",
"assets/fonts/MaterialIcons-Regular.otf": "699f33287223cbff107f42cb405db267",
"assets/assets/images/customer_mic.png": "cb93f62c715982b630b99986f274a075",
"assets/assets/images/home/mic_support.png": "ea0b6f0914eaa7b7e8ae2d3ffbf47e54",
"assets/assets/images/home/popular_bold.png": "6c2fd9f0b0ea7e4fd58e4326bedbb622",
"assets/assets/images/home/lang.png": "0a35c57243f6b7e0450d36612ce50c9d",
"assets/assets/images/home/email.png": "a8667dfde397370180046c6c14cb560e",
"assets/assets/images/home/vector14_light.png": "1265f69be2d110a176534a2bb3a7bcbc",
"assets/assets/images/home/home_activity.png": "5a6bd618e9a436b426a3b8c8264201a6",
"assets/assets/images/home/phyiscal_bold.png": "87fb4c370790ed4e36d9f10887abbef8",
"assets/assets/images/home/trend-up.png": "74c9bbd27908ada5450767e0398211b7",
"assets/assets/images/home/tiancheng.png": "5afe661d5e4d8743b4db9a66dc79d5c3",
"assets/assets/images/home/transfer_out.png": "33569c01cfa9b7869631abba742734cc",
"assets/assets/images/home/question_mark1.png": "af7f43292ffe645c3b7cac6be0d2c414",
"assets/assets/images/home/live_chat_light.png": "e2f2d3f617825de8d9b657cf6c14ab5a",
"assets/assets/images/home/lottery.png": "8b40499b024f5f0f555f80dceb2cacc6",
"assets/assets/images/home/physical.png": "329b2f0a87597c3fbf6e814e81aaade2",
"assets/assets/images/home/vector21_light.png": "0c492467cc06d8dff9f745a92809b356",
"assets/assets/images/home/hb_icon.png": "b5eb4d3b8f45eee5b6bf2f80f366908b",
"assets/assets/images/home/arrow-circle-left.png": "62f1cb1dc1fbb21589232099b7befdda",
"assets/assets/images/home/home_light.png": "61554e8ca5f3e6e37d75138376472a0d",
"assets/assets/images/home/gift_bold.png": "123c3297273a634cb1845b7730fc20cf",
"assets/assets/images/home/jili_slot.png": "d7c2ee2108f6aaa04d3aec8b4a1b215d",
"assets/assets/images/home/telegram.png": "62ec0638888327cdd1dc311131b0c743",
"assets/assets/images/home/betting_record_light.png": "7d47f144871b2f8ad87bd709fa85ee54",
"assets/assets/images/home/main_invite_light.png": "433bb5e67110b2e11624d773950aa6fb",
"assets/assets/images/home/real_person_bold.png": "2c5b9cce80e843e555490e41f31f886f",
"assets/assets/images/home/mic_light.png": "376301b83434ef35a3cd6e4175c78c8f",
"assets/assets/images/home/transection_history_light.png": "3fb80f9011ef0fc711d2bd7d24f30f83",
"assets/assets/images/home/game.png": "717cb0c01cc5802dbb675f3fc3e1f8dc",
"assets/assets/images/home/question_mark.png": "0934dcabc30a09e35d405f22096a5cdf",
"assets/assets/images/home/pp_slot.png": "5adf7cf0af70e1c819b2cc8b770e2c67",
"assets/assets/images/home/vector9_light.png": "2d3fc7fa5d4cdf1bee151b25ade548f4",
"assets/assets/images/home/hourse_bold.png": "9f3f15990804be453287f4f1805bff5d",
"assets/assets/images/home/vector8.png": "61dc91993e3d7e7d8b914f32d05d517d",
"assets/assets/images/home/slot_all.png": "9764110fa32fa673d17e300ec4a7f020",
"assets/assets/images/home/favorite_slot.png": "5b8d3a3023b0efd23ef80e414e9cb814",
"assets/assets/images/home/empty-wallet.png": "9596d10c7c6d871e61f9526873cfc44e",
"assets/assets/images/home/bag-2.png": "3a01e66659a9230540e0f2428aa635e8",
"assets/assets/images/home/lottery_bold.png": "6f5a2bf1ab231548f521c55e3ca87654",
"assets/assets/images/home/live_chat.png": "aad346fdd5501c0b6393672b6011b65a",
"assets/assets/images/home/vector9.png": "182edb0bc8cbb2f64c7c4ac6c3820408",
"assets/assets/images/home/sponser_light.png": "70cbb5a3db828d6a3e83068e80db8f20",
"assets/assets/images/home/sponser.png": "5e9187b29b1fdfd82a196c65368252bb",
"assets/assets/images/home/main_invite_dark.png": "717f6307de1b32d196aca7df7a435de5",
"assets/assets/images/home/vector20_light.png": "6197ead3e1e0931a6c8267ddb07771fd",
"assets/assets/images/home/transfer_out_light.png": "4aae6f2cc8f7042ecc451250897c40af",
"assets/assets/images/home/search_with_shadwo.png": "cf4824811cc6d05cfdec9da39709f276",
"assets/assets/images/home/banner1.png": "9e6fb2cc697f678c40a9fb4f7223a139",
"assets/assets/images/home/vector18.png": "01291b32b87bd858ce24f142dcebb15c",
"assets/assets/images/home/vector24.png": "59d72dbc759981be1aea4e353e7670e5",
"assets/assets/images/home/home_bold.png": "90b8b290342bde61fed146a70e03a1cb",
"assets/assets/images/home/tf_sport_image.png": "c4f936ddb61a6f7223377881616f9258",
"assets/assets/images/home/wallet-money_light.png": "b16a6f22ce102f2312ee64e0635fd48a",
"assets/assets/images/home/hb_slot_image.png": "adcbdafe6f7b7129acf1c489d16b8511",
"assets/assets/images/home/newest_slot.png": "2d7cece6c8e0b919b7a52ffcb4ee47b3",
"assets/assets/images/home/vector19.png": "dc870a7b2f29316f1b8898a05196c884",
"assets/assets/images/home/home.png": "093daeea16a18c8a610ed37a33dd2ff2",
"assets/assets/images/home/vector21.png": "7ca5e71846621a4c2e9585ac4b62b3db",
"assets/assets/images/home/person.png": "f933709e81c2ad0907c195500c7f8a7b",
"assets/assets/images/home/hourly_receive.png": "eb47f81ecd6cea764c422bbade410b26",
"assets/assets/images/home/houry_mask_light.png": "b715320267d7a6ae3a1084ab536f853e",
"assets/assets/images/home/transfer_in.png": "a5519d8611e54d93b7553e9d766c228c",
"assets/assets/images/home/hot_slot.png": "6a6edfd9bd5f1a0cac828865e2aca80b",
"assets/assets/images/home/houry_mask.png": "b101fc0ed0a3473d19f5fbd8492d51f7",
"assets/assets/images/home/vector20.png": "a0c4add4a83dc56b419e328bd469a4db",
"assets/assets/images/home/password-check.png": "d95169ccf8762ed6c82520ae99f7d88b",
"assets/assets/images/home/vector22.png": "b487ba89cf248ceedeccc48b3ef1033f",
"assets/assets/images/home/ronaldo.png": "c8ee61bc9428cbff2641dd452336a961",
"assets/assets/images/home/moon_gold.svg": "0c20032b2c9c49c40c9aae5dbb0454c0",
"assets/assets/images/home/contact_mic.png": "c38c8e737d13a5c6d3fe3e69618dce1b",
"assets/assets/images/home/vector23.png": "0542e7e8870664290f4904686005e9fa",
"assets/assets/images/home/visa_card_light.png": "b87679ebc24c7771e1fdf1fb8305803d",
"assets/assets/images/home/person_light.png": "e35e4760fdfd0e5ea6d8e3839a95f344",
"assets/assets/images/home/cup_bold.png": "b6bfef6fd149eee9f10b4b3bb046504d",
"assets/assets/images/home/vector12.png": "7743568ea9b7d426758daca678d19381",
"assets/assets/images/home/hours_icon.png": "d483640cb2a91722d419448edca4873f",
"assets/assets/images/home/moon.png": "0b76c68f06acc81d1e66b62d5a0d24ed",
"assets/assets/images/home/vector23_light.png": "89155c5e83c3bae2d42152c2d4d1489f",
"assets/assets/images/home/kayan_game.png": "26c9f8ec217bd3250fcda577c979f2eb",
"assets/assets/images/home/vector16_light.png": "9f0fbc8637d0de463a8001fefb2881b9",
"assets/assets/images/home/vector13.png": "7fec8504f064b1341bf3039cd0395260",
"assets/assets/images/home/hourse.png": "f9c96b826ee90626a8a8d14ff4680ec4",
"assets/assets/images/home/mic_bold.png": "158b12149b950fcc4078facec965611d",
"assets/assets/images/home/vector11.png": "7a702aced4c6adcee80782aab3ead9c4",
"assets/assets/images/home/setting_light.png": "502580cedf5bdcd878576555f6807a95",
"assets/assets/images/home/skype.png": "cf5ca471fd77d822addd51c6b2920962",
"assets/assets/images/home/mineiro.png": "72e3b781665b6f5655c1a08886042656",
"assets/assets/images/home/cup.png": "c483ffb1c05ddfe5618787d005a48451",
"assets/assets/images/home/vector10.png": "c9ececa51a1cb7dcf2fa0fb671a02761",
"assets/assets/images/home/live_chat_dark.png": "e7d4a4a9cb01d1ea6e8c9b8c1b228dc5",
"assets/assets/images/home/pp.png": "16d95d6bfbaab669e3fd37b066881a02",
"assets/assets/images/home/gift_light.png": "2e01228075edcaa61f4047ac71383782",
"assets/assets/images/home/vector14.png": "0dcc63aa911625f3ba9565205b1e8d48",
"assets/assets/images/home/cup_light.png": "f8fb983cee54c3b95a9aff68c49db3c3",
"assets/assets/images/home/vector15.png": "183f5e80b8f7fd4abc2cfe6fdfdc8c4b",
"assets/assets/images/home/sun.svg": "9ef3032b4e93c3a3ba7e488057fcea9c",
"assets/assets/images/home/gift.png": "b9c0615db64200c8ff43051da4040a2d",
"assets/assets/images/home/vector17.png": "8611f4f92e6db94ffff7712e4b1cef69",
"assets/assets/images/home/kayan_icon.png": "e40b3234158fdd3299e56eb311379d8c",
"assets/assets/images/home/hourly_empty.png": "a2a4a5ac93fec4ad94ed7c01e439f451",
"assets/assets/images/home/promotion_clock.png": "13daa62352a67fd10817d6241434e0e8",
"assets/assets/images/home/jili.png": "fef86c8c0447ddf7510ce115c93274c5",
"assets/assets/images/home/vector16.png": "411adf0e92b6c4244f7e476ec604bc7b",
"assets/assets/images/home/clock.png": "a9ee329f5bd18b741e37fb7a09b7b0a4",
"assets/assets/images/home/alipay.png": "76051727b7d2c240ef116de2c4c89428",
"assets/assets/images/home/hours_game.png": "33a03a5a5b6d30d92469212973e0b4b4",
"assets/assets/images/home/tf_sport_icon.png": "d92bf015f6ee49b727f9bf031ca6a878",
"assets/assets/images/home/vector4.png": "54b6a963aabcded443fa203f21f84007",
"assets/assets/images/home/super_game3.png": "443aa5c347decf6fc9b29f4a76cceef0",
"assets/assets/images/home/vector22_light.png": "3ed57244f1aeb9fdb9ab3ed71f6e6922",
"assets/assets/images/home/vector5.png": "816bfbd1900996981478043b9b462ade",
"assets/assets/images/home/footbal.png": "c18d9a9aef4cedce5754b5d02739b2f2",
"assets/assets/images/home/real_person.png": "bdb02bea71c1a8498c1fc383ad4114e2",
"assets/assets/images/home/vector7.png": "54644cddb916ef2aea67439fc4556763",
"assets/assets/images/home/sun.png": "7c0726f0875f217895d73f24e868ee67",
"assets/assets/images/home/circle_logo.png": "b3cc126d587182aa6358f5518f32a606",
"assets/assets/images/home/visa_card.png": "95d277af5319ea82faefd5bdd33a19b3",
"assets/assets/images/home/vector1_light.png": "baa18eb6e8e58986426854cbfe5e2238",
"assets/assets/images/home/lottery_tian.png": "b48ac294fe81d8a0d8d8bf3c9367da03",
"assets/assets/images/home/vector6.png": "cd394596c07080134e369787bc01cf66",
"assets/assets/images/home/afb_sport.png": "07ad389d14649682e12898e93b18e1b4",
"assets/assets/images/home/vector2.png": "3ba2c5b5f64923b4982c2ffa69166563",
"assets/assets/images/home/messages.png": "bd267c37bad9c517a7cd314a7d940ceb",
"assets/assets/images/home/money_button_bg.png": "597b7e202ffae81f5fc524b93aa5a6e3",
"assets/assets/images/home/transfer_in_light.png": "2399dd53e8c29004f473434c7584b671",
"assets/assets/images/home/vector3.png": "5cfa1d84fd20c3cd7665e8f5b68fd4b4",
"assets/assets/images/home/live_game.png": "25f7a9c3f7ee7a1cc5712df83254bbb8",
"assets/assets/images/home/vector1.png": "a2dc0dceeec72d05b36aaa66095c28da",
"assets/assets/images/home/vector7_light.png": "6d2c8358905669da36b75e98c699b399",
"assets/assets/images/home/person_bold.png": "7e0291f5641625c357eaa191aad006d5",
"assets/assets/images/home/popular.png": "dfc6c881a115f52457fdf82c1491190e",
"assets/assets/images/home/baby_can.png": "d731cf23c8f85814749613b196934728",
"assets/assets/images/home/invite-poster%25201.png": "c72a7f0961117e6d863ecf5fc41bccad",
"assets/assets/images/home/email_profile.png": "40c5e9f276bdaa8e66471d4112f4f3ee",
"assets/assets/images/home/customer_container_bg.png": "5bdbe5d1fcfda95144ac106ec9ebf27f",
"assets/assets/images/home/moon.svg": "50c96c8b20daccfac2860accbab17bee",
"assets/assets/images/home/edit_pen.png": "26c4e5f8309140214a615b64c210e17a",
"assets/assets/images/home/mic.png": "7641eb23ecf5dd22f6ff22750b06bbf3",
"assets/assets/images/more_icon.png": "4cc980d0cbd303b1f78efb912c40485a",
"assets/assets/images/android12_con.png": "8d69c9eab8b3bb9354820a0f23933066",
"assets/assets/images/drawer/deposit.png": "f8d1afe5cc8b34606333f43ac3070657",
"assets/assets/images/drawer/refresh-circle-blue_light.png": "e3401417c62942ef7132689563613239",
"assets/assets/images/drawer/transfer_icon_light.png": "eacf44ab6644b839294bcb8a0ca95863",
"assets/assets/images/drawer/secondary_password.png": "55772633e12ac0e1393bfe5662d9cd53",
"assets/assets/images/drawer/device_info.png": "0583e00f99e4dc2a33e7d5cb09417be5",
"assets/assets/images/drawer/translate.png": "5fc47e3fde62aa7c8fb6a26783835a24",
"assets/assets/images/drawer/eye_slash_gold.png": "1e22a7f139bd9adf10a726cb416ec0da",
"assets/assets/images/drawer/refresh-circle.png": "7418124dee4a85a5a7e11532ca1bec76",
"assets/assets/images/drawer/withdraw.png": "9a11aa02796302abb244621bed8062c1",
"assets/assets/images/drawer/moon.png": "551aaff4eaddb0e2c543b671222cbac7",
"assets/assets/images/drawer/refresh-circle_gold.png": "fdfaee9c55aba0a887dd78820e83a6cd",
"assets/assets/images/drawer/personal_profile.png": "3747088b478eb22baaacae6554c6196c",
"assets/assets/images/drawer/eye.png": "8ef6a69a2a977ea1fa66e7155dc8254e",
"assets/assets/images/drawer/change_password.png": "006397e1fde453ce09f59a596a530348",
"assets/assets/images/drawer/vip.png": "35b3d5ee782675d169dc42ccbd4239ed",
"assets/assets/images/drawer/magicpen.png": "ad80fc655654e42c9f3433a1b97e3aeb",
"assets/assets/images/drawer/withdraw_light.png": "dd6834ad9564829b05b7aa3435e993e4",
"assets/assets/images/drawer/eye_gold.png": "fa128ab044860e67d047a749478ff319",
"assets/assets/images/drawer/eye-slash.png": "42bf9af083bb73f9f7d8a1d329ce4a92",
"assets/assets/images/drawer/tranfer.png": "e677d8b5dc67c007acb40a9dc849134f",
"assets/assets/images/drawer/drawer_bg.png": "8364d5ed2111ffba0b7c60d2bf8ba374",
"assets/assets/images/qr_code_overlay_light.png": "0fc8188aed565a75a5ea10bbb98c055e",
"assets/assets/images/invite_line.png": "ace67ad7e86da13b0ef9668e643b995a",
"assets/assets/images/vip/card.png": "fda4238c36a4244b7923c7686f4170af",
"assets/assets/images/vip/vip_coin.png": "b578dabe59bac4c388523bdb8cfb3b0e",
"assets/assets/images/vip/card_bg_dark.png": "c7f59aa30eaef737e3f1630fece0dc0c",
"assets/assets/images/vip/cake.png": "55812bf759c678ad99d3977aa97f9e8d",
"assets/assets/images/vip/suprem.png": "904493fa397d119fcacdb43f411440f1",
"assets/assets/images/vip/sms.png": "fe4fff523056829d48e6f2ca8e7ace13",
"assets/assets/images/vip/card_bg_long_light.png": "8c4960ff62d5e3d4bb72015bdd88d77c",
"assets/assets/images/vip/vip10.png": "5d02b4f794cdb79ef82c469fb8bd0222",
"assets/assets/images/vip/vip10_bg.png": "58bb0adb0eef450ca6c2efc6c2375adc",
"assets/assets/images/vip/vip9.png": "e9ac44b622c37e7de3f78115a0030da9",
"assets/assets/images/vip/supremBG.png": "8db0bb94f47534a094ee246a6ae35130",
"assets/assets/images/vip/vip8.png": "c019e96a42dd777c0d0234cc985f350a",
"assets/assets/images/vip/vip_deposit.png": "2c593a6be62c09f70618a647a3840649",
"assets/assets/images/vip/export.png": "e3aa7d3344171f7cb42eb36040d57f3a",
"assets/assets/images/vip/card_bg_light.png": "954235b6e62b166ab966e40e42d7575f",
"assets/assets/images/vip/vip0.png": "88269ff4a40427a02d9e8ebf5e4dbc15",
"assets/assets/images/vip/vip1.png": "d4081b38dc448f310023e1a0c72223ad",
"assets/assets/images/vip/vip3.png": "cff577ede838da5a6279e83b799e92ce",
"assets/assets/images/vip/vip2.png": "a5cfa551f23e7b9d5e03652edce19ac1",
"assets/assets/images/vip/vip_level0.png": "58bd317c08e11094f2908c9d58d9327a",
"assets/assets/images/vip/vip6.png": "f715115b3c9688559637d0f5ffdf255a",
"assets/assets/images/vip/vip7.png": "72c18151fc8266c5cec1c32f89238acf",
"assets/assets/images/vip/vip5.png": "54a0419032dfa5f1f4ca6cbc83245b01",
"assets/assets/images/vip/vip4.png": "d26cdffc8edf97d92ed699bca696387f",
"assets/assets/images/vip/downgrad.png": "d5b32c8417b8f832c7d6b528dc28528c",
"assets/assets/images/vip/card_bg_long_dark.png": "0d78c33ff5f1ab867b13bd093cbeea3c",
"assets/assets/images/vip/vip_detail_mask.png": "5bed77cdc37875e2b4a462ec0aba8a07",
"assets/assets/images/vip/sms_light.png": "591eba1f79958c4946bee58dcfe9f4f0",
"assets/assets/images/vip/vip_deposit1.png": "751bbeceb0dde924ec9e4bb7b09f0913",
"assets/assets/images/vip/vip_coin1.png": "d48f3f80583fd7a83507c83bef7009f9",
"assets/assets/images/vip/minus-cirlce.png": "2fb350751c2b6d0c829a5e2ca31fcfee",
"assets/assets/images/splash/splash2.webp": "2b2cee0a03754b78ba6aa6a183704967",
"assets/assets/images/splash/splash_circle.png": "427cc93c04fa3932e467fa2600834e42",
"assets/assets/images/splash/bg_image_search_light.png": "fae8001eda73161ec8aace61fd0d5728",
"assets/assets/images/splash/splash_circle1.png": "7d8e9da35763d884a852e75f2d035e22",
"assets/assets/images/splash/splash3.webp": "783cce82b6e4c079fa0dd27669f47abc",
"assets/assets/images/splash/splash1.png": "f8f9d6aeaa27821a5ba74d064ae58774",
"assets/assets/images/splash/bg_image_search.png": "6c0d5a71c1596222d5977d33a01745c1",
"assets/assets/images/splash/splash3.png": "3069e598eca841e4882b9f21ab1d19cb",
"assets/assets/images/splash/splash2.png": "c9f6ab360b2183755e173bb1a5d1607d",
"assets/assets/images/splash/splash1.webp": "2a3ed2c0d4440ae2d655fb2e46bf8e59",
"assets/assets/images/splash/mic.png": "110003039430036d95035cc14101c2d2",
"assets/assets/images/logo_light_theme.png": "f953b75376736e836ea27c2e471b209e",
"assets/assets/images/profile_img.png": "672144ac68b76ee98d11594023b9f28c",
"assets/assets/images/login_bg.png": "3b49b8f46d4f9e0441ee5ea6670e317c",
"assets/assets/images/real_mad.png": "9b4fd7691f905ba165463c07b0aec07b",
"assets/assets/images/deposit/info-circle_bold.png": "d5596b6a3a775b14c4ed0fd8b6c43e41",
"assets/assets/images/deposit/bitcoin.png": "be2c23c26d5005d1cce0c48002aed1ef",
"assets/assets/images/deposit/shield-tick.png": "f95b16616cf826733b72f4e33a41f571",
"assets/assets/images/deposit/copy-success.png": "06b4ebf4f331a6e5231c8c05c007b935",
"assets/assets/images/deposit/debit_card.png": "a132b20992c582d74b478ec7eea6b965",
"assets/assets/images/deposit/add-circle.png": "e89c7b2fd528c86d708ad5fd75a30c85",
"assets/assets/images/deposit/alipay.png": "5526667aad43f078e46d4b508efde199",
"assets/assets/images/deposit/bank_card.png": "e6cb19540c1235bc1457770d38d498a0",
"assets/assets/images/deposit/visacard.png": "8b58f5cad6c0b19ddabc4553c63c2b9c",
"assets/assets/images/deposit/wechat.png": "b2f458afeeedf164f791448310a1f329",
"assets/assets/images/deposit/tick-circle.png": "773814d175924321c95a8856a915a915",
"assets/assets/images/deposit/copy.png": "4ad4a89dc5d31ec62063240c3d2a5a50",
"assets/assets/images/deposit/info-circle.png": "9388df77397be959a7241165d0450374",
"assets/assets/images/bg_light.jpg": "82b4aa2f10b04d112a29e5342a698fc0",
"assets/assets/images/juvnts_mask.png": "7cc9d95b5399378d8159db5e695e1616",
"assets/assets/images/register_quide.png": "dccf1bf66c43b1e9cf862128162df5f2",
"assets/assets/images/arrow-right.png": "095e0d6fba448ff6f583c4a1d8eb5361",
"assets/assets/images/circle_email.png": "840d0fd221651e4e8a6ffca536c9a831",
"assets/assets/images/serie.png": "dba7cdc4f199a2dbf439091af5fae66e",
"assets/assets/images/bundseliga.png": "cf3e35086b3be8f8b08910fad99a4540",
"assets/assets/images/splash2_new_light.jpg": "ec11fcf9ae624707d0c362439cd3b01b",
"assets/assets/images/juvnts.png": "80a6c5035aa4938dc496069981417cf6",
"assets/assets/images/login_bg.webp": "8bc9af4bb0d10c5a7351eb1878ae8cb5",
"assets/assets/images/lottery_static.png": "486ea9175b2e6d50416b8b60fff7e0aa",
"assets/assets/images/activity/cake.png": "35721995cc82bd9f99c2498cd2a9f408",
"assets/assets/images/activity/coin_dollar.png": "576ca7cbaffe468b977f1fbdaee14bde",
"assets/assets/images/activity/dollar-circle.png": "cfe189438d927f5d53f9906a7123eed0",
"assets/assets/images/activity/card-add.png": "8f978aa0a2d657a300bfdf42891d3f59",
"assets/assets/images/activity/card-tick.png": "232152d65242d2b876acda0f13a05977",
"assets/assets/images/activity/personalcard.png": "e00fe41c419dd064ab24479b0a978612",
"assets/assets/images/activity/coin.png": "81aa008ae597248011aa015806e60d6a",
"assets/assets/images/faq/betting_tutorial.png": "7484586a2b0a7b03d14c971539fa09f4",
"assets/assets/images/faq/wifi-square.png": "88bae5f72179693c09293eee4c9eb497",
"assets/assets/images/faq/withdraw_down.png": "be2e0b38c61deb3a30271183d2a4f141",
"assets/assets/images/faq/mega.png": "1412c2bcf39d177ccae9517209b7a4ef",
"assets/assets/images/faq/sponsor_page_image.png": "c96f99089f905330d5e55c5f135a6a97",
"assets/assets/images/faq/lock.png": "4b34137c7aa860401b97c55ebd1fc245",
"assets/assets/images/faq/sponser_richer.png": "494b79ec18d4014499b9f28a0ae4d9fe",
"assets/assets/images/faq/cup6.png": "b0a1ecba7d56b16465c2f5e20e4270f8",
"assets/assets/images/faq/shield-tick.png": "624a169240c6b89b129efe7cb11abf1f",
"assets/assets/images/faq/cup5.png": "15d9c5f55ed5b9944f592dc7d09bcff9",
"assets/assets/images/faq/cup4.png": "8ca5139bb89140b473bcec244c78daf9",
"assets/assets/images/faq/cup1.png": "c4ac0bb8bd7dd9bf73c798205d59a956",
"assets/assets/images/faq/cup3.png": "51bb2d59650084838a934ddfd6e71c31",
"assets/assets/images/faq/like.png": "852e1fe8e40740e88e5887f6611b5114",
"assets/assets/images/faq/cup2.png": "3f76f8663a9ac801c8f92e488b4cd980",
"assets/assets/images/faq/refresh-2.png": "fd063b5c715609bcbfe26c2b3eb03a4f",
"assets/assets/images/faq/sponser_img.png": "f8db4663f8b78cbd8b7dcec21804ad4d",
"assets/assets/images/faq/sponser_winlok.png": "224517d56d7f8f1debfe8732757a84b0",
"assets/assets/images/faq/lamp-charge.png": "de518af71c7c7cc399e728516398cfb4",
"assets/assets/images/faq/btc.png": "ef654fe961f101d0f1b3302e23cf312b",
"assets/assets/images/faq/withdraw_up.png": "f014cfbafe1627c0619377916d2439f1",
"assets/assets/images/faq/game_tutorial.png": "0961c42cd43022329431eb96c5a6455f",
"assets/assets/images/app_logo2.png": "8ef693f2bf5e554fa4c82074680ae974",
"assets/assets/images/app_icon2.png": "4ec8165943b8fcc0f26b0331b19ab13b",
"assets/assets/images/mask24.png": "c37b91e3c24c580011f7f8be1b5ad034",
"assets/assets/images/dialog_blure1.png": "c52c493f2b86b0c5449b4d5bd7255e32",
"assets/assets/images/splash_bg_mask.png": "d46d3810b855a9b5b3a417b092b8aa9c",
"assets/assets/images/deposit_old.png": "5cf347e07e8c48a9660e8dc3c6c2d6e6",
"assets/assets/images/juvnts_logo.png": "d1c919ddf49d9db800f8556f16dd2e89",
"assets/assets/images/bank_logo.png": "1d779cf5ce257eb4c897627715541e56",
"assets/assets/images/app_icon1.png": "6a40846ef31f55c36b895b73b7b4bbc3",
"assets/assets/images/coin.gif": "e232c1d291e0d6e28f9baecf67a1c57d",
"assets/assets/images/philippin.png": "fd92fac165ed9e555725b327408871f4",
"assets/assets/images/loading.gif": "c24c9822c16d5916dd2fe715d378904b",
"assets/assets/images/login_start1.webp": "30cab992a2cc7fcd95bbb0e6057774ff",
"assets/assets/images/malaysia.png": "05d82ab0118252d354fb093a5849c937",
"assets/assets/images/agent_banner_img.png": "9c8414cd8aee915bfe4841ae11e2766b",
"assets/assets/images/invite_icon_new_light.png": "9a871fc39371a7f69332197340e537a3",
"assets/assets/images/invite_icon_new.png": "185f99b9df22a8cf62d6f57a9f4b9ddd",
"assets/assets/images/clipboard-close.png": "d29b2bfd33380239805a5994d8bc82de",
"assets/assets/images/intro1.png": "e9a6dae49eb21517a61af7b1766dcf71",
"assets/assets/images/app_logo_new.png": "bc0e516bd0778c2d3ef52bf7279084be",
"assets/assets/images/login_start1.png": "0069fe53d7493882b63bfd308372c80a",
"assets/assets/images/splash3.png": "6e87467983d1e4c6222be498a9c84f23",
"assets/assets/images/intro2.png": "63df67a77bc7c707f89a55ee8f636e59",
"assets/assets/images/intro3.png": "d9092a3703d4d018b2aa8ee1704e5e51",
"assets/assets/images/british.png": "8ff09e59f1f6ca5ef3ffd880a71fbf58",
"assets/assets/images/profile/betting_record_light_profile.png": "34aaacbe6b7ccb206ac8b596de100117",
"assets/assets/images/profile/background_button.png": "b45740c609476a3067916ec061973e3c",
"assets/assets/images/profile/live_game_icon.png": "520ef5cd2cece97599c95e9344497a05",
"assets/assets/images/profile/refined_version_icon.png": "b4f4ce8ed5be3fc07d2aa95b74dcf168",
"assets/assets/images/profile/hourly.png": "504b6769c285091ed3fcde00cb76ad43",
"assets/assets/images/profile/maintinance_setting.png": "086757b4329bca607ad524cdb2ce4ed2",
"assets/assets/images/profile/transection_history_light.png": "465e1023e9e629f3829b55094a2badd5",
"assets/assets/images/profile/setting_light_profile.png": "d672004341210c0b1c763b5ada162ab4",
"assets/assets/images/profile/recruitment_light.png": "3db21ce912b20a4604c0f6cc530bfd59",
"assets/assets/images/profile/rotate-left.png": "4e568743388f7f8a466aff252ac9eee6",
"assets/assets/images/profile/hourly_light.png": "36ec46ac3255e37f47d1a5b9264d22d0",
"assets/assets/images/profile/recruitment-page-image.png": "8fcd6c32408d908ac54c69718d02b7e3",
"assets/assets/images/profile/recruitment.png": "161a4d5dfbdaf89afc1ec9400358005e",
"assets/assets/images/profile/setting.svg": "840eea16726f44247a8331107e020710",
"assets/assets/images/profile/wallet_money_light_profile.png": "451c38caac3e4585036ff08f58188cae",
"assets/assets/images/profile/live_game_icon_light.png": "fa004477cab7219161bc0ea97c656631",
"assets/assets/images/profile/setting-2.png": "858f26b41ec78dc9b21a03a42d09a5a2",
"assets/assets/images/profile/betting_record.svg": "efeed4ad0975268269b3cb9bec58979f",
"assets/assets/images/profile/wallet-money.png": "bc61469d94613cac32d7cdc924d1c5f2",
"assets/assets/images/profile/invite_icon.svg": "aa4c43c4e760817d10c0ea0edb7b4adc",
"assets/assets/images/profile/transection_history.png": "9f808ba277a9e9d14be64b5a1333f7fd",
"assets/assets/images/profile/transection_history.svg": "bfea317e46a21358501d1838139d44a7",
"assets/assets/images/profile/help_center_icon_profile_page_light.png": "6c50b0de30491c42d05328b903659d90",
"assets/assets/images/profile/help_center_icon_profile_page.png": "305da790e20f3c4da6c091d80a68690f",
"assets/assets/images/profile/vip_bg.png": "7cafd2b5f0d99e7d31455bc080f6469c",
"assets/assets/images/profile/youtak.png": "a13c9f01a677b241c374fb6c2c455f44",
"assets/assets/images/profile/invite_icon.png": "1c46554ff431604d7f70521701c26b88",
"assets/assets/images/profile/stars.png": "df277665a23d7df3e0b455161ee1105b",
"assets/assets/images/profile/youtak_light.png": "b7d87f8a15f8dec7e32c9a230abe6baa",
"assets/assets/images/profile/vip_image_black_white.png": "f91fa30272be7cf989512779f2cec0a0",
"assets/assets/images/profile/wallet-money.svg": "0561a290d9e46e6265dfdf9fa90e0ac7",
"assets/assets/images/profile/betting_record.png": "e936e82995f6dad9163fcfa4e43bd4af",
"assets/assets/images/profile/deposit_light.png": "fdc3df2dc60b6eb5d105bf250a7fde57",
"assets/assets/images/profile/setting.png": "f0342bf1b2595dbab3efebaa0bd8b5fe",
"assets/assets/images/profile/recruitment.svg": "210a3a765ed2d395267f3750eeb1b2be",
"assets/assets/images/profile/info-circle.png": "545546caf454ebb6f6b11dc9e45e7524",
"assets/assets/images/profile/mic.png": "abdccc74eafdaa6f10518a4c3b5c6c5e",
"assets/assets/images/splash2.png": "9bb8af299567ae61e935ea85eaa3211a",
"assets/assets/images/intro7.png": "56419191cedb41432c185df77526bf7b",
"assets/assets/images/add-circle.png": "6e3b91ac7ad7ddf3e35510c51a41ec51",
"assets/assets/images/intro6.png": "dd42e74f0923051e33edb23183c7d8fc",
"assets/assets/images/intro4.png": "9686725fd55ccb9d6ddf974de77d4c40",
"assets/assets/images/login_bg2.png": "de6eff59b8afb1ba8c27eece8df3d3d6",
"assets/assets/images/splash_bg_mask_light.png": "19364fa2e5e73c96e09f3cbd969b4c3e",
"assets/assets/images/customer_bg.png": "a7796770b55ff5223a2a6be1375f0af9",
"assets/assets/images/intro5.png": "13816592a0a70dc890370deac16bfe47",
"assets/assets/images/discount_border.png": "66ca7dd0c024af1373db3b7bb1a7a084",
"assets/assets/images/home_notify_bar_app_logo.png": "effd1bcf07d44f361ee79f5d73c54124",
"assets/assets/images/app_logo.png": "00f4d0ff6608e9e67c9fa923866a952a",
"assets/assets/images/rain_vector.png": "e299209e4b40c759c55d6d208d62ca46",
"assets/assets/images/withdraw/emoji_unhappy_light.png": "90085e32fecbad56841651f8bd702159",
"assets/assets/images/withdraw/emoji_happy_dark.png": "2c67365cd6d0e3cb86661a92c7a72ae6",
"assets/assets/images/withdraw/emoji-happy.png": "da9eba25a0af1d67ac022fb369a62432",
"assets/assets/images/withdraw/flag.png": "8a3f5e09b678fe63f908235ee07e6dd2",
"assets/assets/images/withdraw/apply_withdraw.png": "0d195fd0c11ced6066469ddafae5d92d",
"assets/assets/images/withdraw/withdraw_field.png": "80d2cfeb6bfdecaa4d63961588a374cf",
"assets/assets/images/withdraw/close-circle.png": "3d40ba18db8256763c4cfb0f5213cc99",
"assets/assets/images/withdraw/progress4.png": "9bc1430ac85ab67a6a3076c55e5081fb",
"assets/assets/images/withdraw/progress3.png": "4a1bcabcf1ea8a474ece072ddb425d2f",
"assets/assets/images/withdraw/progress2.png": "da05162d071ef08bf883cd189b666ba2",
"assets/assets/images/withdraw/emoji_happy_ligh.png": "8c745d8719cda6636e63c94f0654d16a",
"assets/assets/images/withdraw/progress1.png": "874a1e976d415af4f45fd108a0da5321",
"assets/assets/images/withdraw/receipt-item.png": "d91dfd437afa56eefd5df9c122dab67c",
"assets/assets/images/withdraw/card-remove.png": "e084cf8a1d07b95e272113c30aace27e",
"assets/assets/images/withdraw/emoji_unhappy_dark.png": "abbea962d116969af25f9460c364e238",
"assets/assets/images/withdraw/cloud-add.png": "f798bead76d1ff15f4801cca267a7e27",
"assets/assets/images/withdraw/progress_empty.png": "bb0b2b696761cd9b1038e8516e06032e",
"assets/assets/images/coin.png": "919d1c623d9509653bdb4e22e7d51591",
"assets/assets/images/qr_code_overlay.png": "f2e55158e2d9dc73282a4aade161a042",
"assets/assets/images/send.png": "82ff08be0ea9248e650c97cdafc950f2",
"assets/assets/images/no_internet.png": "ef95839c78d98df35aa580fbd1348808",
"assets/assets/images/mask.png": "0975ed43953a4971325ec89fffef039d",
"assets/assets/images/loading.png": "0132038f92a10fe0bf1858053557c044",
"assets/assets/images/game_tutorial.png": "3d74ac0a128aa948010ab6a915e74507",
"assets/assets/images/customer_mask.png": "e81696f9c44d913fe0d7f244237af344",
"assets/assets/images/splash2_new.png": "ad0eb2e8b69a9605b93c7065d6bb0d86",
"assets/assets/images/bg.png": "e15e9e2bfff2cc3c807e955a8358b61f",
"assets/assets/images/dialog_blure.png": "6ef98c73383624e77104340cff931a90",
"assets/assets/icons/promotion_step5.png": "78be3262236423d6d026d4dd467b7e80",
"assets/assets/icons/CN.png": "b1f914da8f801ac350e2447e383f2e4e",
"assets/assets/icons/promotion_game.png": "f3e0347de34b43f932421d5b99ace39b",
"assets/assets/icons/agent_benefit4.png": "55087aa234d47368163dde5bb02d4729",
"assets/assets/icons/cantones.png": "ca6076a7a506c0b7c423bfe8dd62ba1f",
"assets/assets/icons/calender_bold.png": "b64d4cfa3133fb5ae3a9b684e01f9868",
"assets/assets/icons/check.png": "72ddab26920ea51fb02b0c262858c624",
"assets/assets/icons/message_read.png": "50671ee22fc753bbe6ca0078eea1389f",
"assets/assets/icons/plus.png": "f19a214eacf25b753f5b37a27cbb0549",
"assets/assets/icons/agent_benefit5.png": "4dcf9393596e4002ec34287cb60201a0",
"assets/assets/icons/promotion_game_light.png": "5889e893851caab4b9fa5c2856b80cc0",
"assets/assets/icons/promotion_step4.png": "308feb110180335d8d27b0336a0f2ad6",
"assets/assets/icons/search-normal.png": "07c534dc6a4f217a07107caf08d72927",
"assets/assets/icons/promotion_step6.png": "1799689c8e69163726ee258c0359c0ae",
"assets/assets/icons/emoji-happy.png": "219c57da203cfc35e931fd21d416756c",
"assets/assets/icons/telegram.png": "3621abdffd13bdaac49fa861111b2d44",
"assets/assets/icons/about_arrow_down.png": "63d86009533b72c34c78362e5e8f57eb",
"assets/assets/icons/paperclip-2.png": "363f54950808c100f841a484ffb3be06",
"assets/assets/icons/agent_benefit6.png": "f1424e2111122453bc8b3bf83d460641",
"assets/assets/icons/data_icon.png": "bcdccb16576b40bea6e699c2cc9e511b",
"assets/assets/icons/customer_service_icon.png": "ed8765ebfc678bcd44612bef5e791328",
"assets/assets/icons/profile-add.png": "6a278cf180a863871922e6c3cfd3cb81",
"assets/assets/icons/promotion_step3.png": "11fca413afb6ce11fcf1a8a7eb66f3ef",
"assets/assets/icons/agent_benefit2.png": "680e722741608780b949224a0615f676",
"assets/assets/icons/abbout_Mask_dark.png": "9d90f9c66c2887624706a4efa7300092",
"assets/assets/icons/invite_group.png": "95e2d1aecbcf067782b95a507de445af",
"assets/assets/icons/invite_icon_light.png": "0d80f75c8bacbc007f44b80be8a4db75",
"assets/assets/icons/hot_slot_unfavorite.png": "724dd4b29ec863a45c3afbe508955bce",
"assets/assets/icons/agent_benefit3.png": "1fe11f09390932213d982d17272be16b",
"assets/assets/icons/promotion_step2.png": "0f005f60eb7b848524f150d5b1d32c68",
"assets/assets/icons/receive-square.png": "5f648147e84699109fb107811f68e7bc",
"assets/assets/icons/emoji_unhappy.png": "70d1a7540817b30f1ce5eb713bab90c5",
"assets/assets/icons/agent_benefit1.png": "381ab4db84daed85def3c38470d5f92d",
"assets/assets/icons/link.png": "aa50720441581129620a5efce60be2c7",
"assets/assets/icons/about_agency.png": "f8d23e161d965206212c66c4f8c731a3",
"assets/assets/icons/invite_V_icon.png": "ec53115d90084b14fd5594595d214a06",
"assets/assets/icons/promotion_step1.png": "bd3916e5883d1836a74bd09174c296af",
"assets/assets/icons/profile-2user.png": "4eb8465705330a512898065b56275d1e",
"assets/assets/icons/profile-2userBold.png": "956cb877a414bcb0c01add4d99063728",
"assets/assets/icons/cn_icon.png": "cbdb3e4017920f916b900fc730009009",
"assets/assets/icons/arrowdown.png": "7af3b21a5043d269328a8bd46dad388e",
"assets/assets/icons/app_logo2.png": "b992020c5efb4af0e159abba081c9eb0",
"assets/assets/icons/calendar-add.png": "036c1bb7f016450bc88d8fb234d4a7f3",
"assets/assets/icons/en.png": "8bf58b9cc803071f6b08e7a30f747cc7",
"assets/assets/icons/gift_colored_icon.png": "6d786e9d38b374783511015982dbf36e",
"assets/assets/icons/faded_arrow_forward.png": "7c7654d455d4575348fdea8ae6046467",
"assets/assets/icons/inactive_square.png": "8c0002f6ab0d31aff06ff5397264f13d",
"assets/assets/icons/hide_password.png": "55e4efb422d54f327bf13ea69810446e",
"assets/assets/icons/visit_profile_icon.png": "783f9478a486d19bd07beeba588fb353",
"assets/assets/icons/binance.png": "db1659069d5d0cf5a55672ade571048b",
"assets/assets/icons/dollar.png": "c1717329abb64b53051b315bd1899d7e",
"assets/assets/icons/person.png": "52655abfe1e8ce5bce3a697554b11009",
"assets/assets/icons/clipboard-tick.png": "b7095efc515a2c010020b75f8be71afb",
"assets/assets/icons/fast_transection.png": "6b2274602a5812c771889cff070d6cab",
"assets/assets/icons/promotion_step5_light.png": "3f6346840a69fe32c97896fc35a6b682",
"assets/assets/icons/selected_tab_light.png": "cc0727e8a64287c2fa196ae93d07e1b9",
"assets/assets/icons/safety.png": "8b0ebf3d2e58320356fc265c10d46745",
"assets/assets/icons/check_2.png": "ab558f786f45545ef911932eea698173",
"assets/assets/icons/menu_refresh.png": "767abfb0d826060c645d4c5abe9fce34",
"assets/assets/icons/agent_plan1.png": "337d347ac92a576f0413edbc1d3b708e",
"assets/assets/icons/abbout_Mask.png": "722d9b7c411a21cb8147a3ebbfea6307",
"assets/assets/icons/agent_plan3.png": "77d09f87db9492b771be7696aac7ce63",
"assets/assets/icons/invite_rebate.png": "d4d7edaf453317ad51f12630798e9b11",
"assets/assets/icons/huobi.png": "843c8807787795956dc01044ad309593",
"assets/assets/icons/agent_plan2.png": "0241399bd2901969c065206f8544a294",
"assets/assets/icons/telegram-recruitment.png": "f61f651026be676004d2611570beaa3e",
"assets/assets/icons/whatsapp-recruitment.png": "bc1deb97f70faf029a5f8a41a6372d0e",
"assets/assets/icons/englind.png": "eaee7cfb42b159aff9cb19dfe43f1357",
"assets/assets/icons/home_money_icon.png": "2afcceceef704596b17623a70299a84f",
"assets/assets/icons/hot_slot_setting.png": "602a846926840de9cb2b38cad6de1a7d",
"assets/assets/icons/apple.png": "ba64e931263ed00dfb433fcbf9270b65",
"assets/assets/icons/hot_slot_favorite.png": "f72d79261289ec5410706492a12d5856",
"assets/assets/icons/visible_password.png": "da38cf8b69aabcf51d64c626d28d0f92",
"assets/assets/icons/layer.png": "b874bf5f44a5fb542998297970e35989",
"assets/assets/icons/money-recive.png": "2113f42832818653cc06232f396f2511",
"assets/assets/icons/lock-circle1.png": "bbd8a3c0086d6153005b839747499dd1",
"assets/assets/icons/menu.png": "8c51e8f778e79f5bd8316c7769e1e394",
"assets/assets/icons/traditional.png": "59edc267e56a417aecb0d703302c00ef",
"assets/assets/icons/lock-circle.png": "f3750de5a5676ba203bb53b04cba72e9",
"assets/assets/icons/personalize.png": "312b35676fb9499419fd231dbb296135",
"assets/assets/icons/arrow_forward.png": "c0dbbdee57cb1b80dc04cd218731b6a9",
"assets/assets/icons/profile-circle.png": "e62a90795fc2586a38b2f1d0840ace14",
"assets/assets/icons/Mask%2520group-1%2520(2).png": "cc0727e8a64287c2fa196ae93d07e1b9",
"assets/assets/icons/enabled_text_field.png": "6140d90c91c901ab7b99847f760d8f45",
"assets/assets/icons/twitter.png": "02f8f4c6fd6b239c547ea38943f73bcf",
"assets/assets/icons/arrow-square-down.png": "356bbebe63503647787c6e213b556581",
"assets/assets/icons/gift.png": "5b30005351fe0846d8b73ec32385af53",
"assets/assets/icons/share.png": "167c56815ec7193dc869ae05ede6f9a1",
"assets/assets/icons/profile-tick.png": "52865db5ad3c013e8c023217d9d322c7",
"assets/assets/icons/invite_wind.png": "3904a5d100a49aea60cb622c073ddb1a",
"assets/assets/icons/strong_encrip.png": "9160be30ee14491bace8a64d7f35003b",
"assets/assets/icons/chines_currency.png": "78e86d7835823b45fe0f8223908e66a4",
"assets/assets/icons/dollar2.png": "0869e31467cf1ef5bd70a8f083609a98",
"assets/assets/icons/promotion_plateform1.png": "b12159d9422bc5b3d5666e980e67ada8",
"assets/assets/icons/dollar3.png": "bec27d939012e6b9054c0c400e0fc8ff",
"assets/assets/icons/volume-high.png": "621cad56a6e638b97f3824cd8e7cb427",
"assets/assets/icons/danger.png": "3daa51df4c05ef165dff4f64fca9c031",
"assets/assets/icons/menu_full.png": "f2809bb8ff01e3a655a9e379081150d3",
"assets/assets/icons/telephone.png": "3610d582ea8ba5d92f68b813c0c014d3",
"assets/assets/icons/record-circle.png": "9e1c72a0b1a80bdb476cc5364fa93cbf",
"assets/assets/icons/promotion_plateform2.png": "b391464090dc50b55df32365fb59d163",
"assets/assets/icons/promotion_plateform3.png": "821a983bed66b5db433250434be5f793",
"assets/assets/icons/lock_icon.png": "da466509a74ecc0dea87b1efbba0397f",
"assets/assets/icons/invite_icon.png": "e7022cbf7091f2b0f950598266e3b289",
"assets/assets/icons/bag_cross.png": "c64998c29c0ce6c6437b66e79586be77",
"assets/assets/icons/whatsapp.png": "5297e99c4bd5cbd31e35fdc86a8b17d7",
"assets/assets/icons/google.png": "732d5493ffaa0736388f8f9d7418cb01",
"assets/assets/icons/facebook.png": "ce1f1c51b4e62f0cc6c5b300a56f6193",
"assets/assets/icons/whatsApp_icon.png": "451a7d89965feb5fc8fb219ef276bffb",
"assets/assets/icons/j_icon.png": "e9f7b4fe14694eae0f31dc1d26bc4baa",
"assets/assets/icons/invite_barcode.png": "43994858dcd55dce3a288db2e15dbb86",
"assets/assets/icons/chat.png": "878d13c38f3868ac31f17fbf4c338bc8",
"assets/assets/icons/search-normal_splash.png": "9d53e464b13807513b6678e59f1a8b43",
"assets/assets/icons/close_icon.png": "dff4737c590ddb34dc4c1810f69c2b76",
"assets/assets/icons/about_empty_wallet.png": "66d8c10b546d499e0501b683c7044130",
"assets/assets/icons/high_quality_user.png": "a0de37f7967902cb11bb089f24c53ae7",
"assets/assets/icons/sos.png": "f11e2f1b2c631121b6a37716c66b0db9",
"assets/assets/icons/hourly-arrow-left.png": "7d18821d72623d26bc354138839bff35",
"assets/assets/icons/promotion_plateform4.png": "dceff9ad1b3e9b8f8a4e204f32c5937c",
"assets/assets/icons/icon_wallete.png": "0d213a4bdef9a523ed31d63598052cc8",
"assets/assets/icons/selected_tab_dark.png": "f91b5ad2f0bfefae76c03dac769bfa69",
"assets/assets/icons/mx_play.png": "7703a272adc24f3683981aecdce4f72d",
"assets/assets/icons/close.png": "3e72868fe28cbf4d9bf999c8cee689cb",
"assets/assets/icons/discount_lock.png": "ff41bb023e072c621e5e9143e05ecdf7",
"assets/assets/icons/about_account.png": "4f6259a417e8d7dbe1dcc40ddfd2766b",
"assets/assets/fonts/chinese.msyh.ttf": "12916d9b61a4f1381ddb11ec0b53f8a6",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.js": "34beda9f39eb7d992d46125ca868dc61",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/canvaskit.js": "86e461cf471c1640fd2b461ece4589df",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"main.dart.wasm",
"main.dart.mjs",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}

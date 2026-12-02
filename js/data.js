// ============================================================
// data.js — Single source of truth for all data
//
// const data     = all hack games (tiptip + gta + spike + freefire)
// const featured = featured/favourite games (yeuthich)
// const tips     = tutorials & tools (ipa guides, installers)
// ============================================================

// ── GAME HACK DATA ──────────────────────────────────────────
const data = [
    {
        "title": "The Spike Cross",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/03/bd/ff/03bdff0f-b915-c3ff-c838-949a1a1eca14/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
        "description": "✅ Unlock All Characters & Skins 🔥\n✅ Custom Character Stat Buffs\n✅ Ball Skin Mod ✨\n✅ Map Mod ✨\n✅ Unlimited Effects\n✅ Unlock AI Skills\n✅ High Camera View\n✅ No Cooldown V2\n✅ My+, En+, Ball+ ⚠️",
        "download_url": "https://www.mediafire.com/file/hk7st2cb2gc6f16/TSC%25E2%2580%25A2TipTip%25F0%259F%2590%25A7%25F0%259F%2590%25A7%25F0%259F%2590%25A7_8.4.108.ipa/file",
        "version": "8.4.108",
        "updated_at": "2026-12-02",
        "size": "746.81 MB"
    },
    {
        "title": "Plants vs Zombie 2",
        "version": "13.6.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a9/3a/84/a93a84ba-0b13-bb39-92e3-a992928252d9/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vàng không giới hạn\n✅ Đá quý không giới hạn\n✅ kẹo Không giới hạn\n✅ Granltes không giới hạn\n✅ Hạt Giống không giới hạn\n✅ Mặt trời không giới hạn ( tăng thay vì giảm )\n✅ Unlock Cây ( vẫn phải cày 1 vài cây )\n✅ Custom Mastery ( 1-200)\n✅ Không tốn mặt trời\n✅ Không thời gian hồi cây\n✅ No Ads",
        "download_url": "https://drive.google.com/file/d/1r0E2j16BHXWXFHFkL-oow1FpktbMaAvo/view",
        "updated_at": "2026-11-22",
        "size": "129.59 MB",
        "fake_downloads": 954571
    },
    {
        "title": "Brotato",
        "version": "1.3.425",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c9/bf/be/c9bfbe8b-de32-e036-08ad-374aa9091caa/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅Free Shop",
        "download_url": "https://drive.google.com/file/d/1JMoMvnYZZWcVt8nXf6Sat8UL0hFCTnZw/view",
        "updated_at": "2026-11-22",
        "size": "143.29 MB"
    },
    {
        "title": "Soul Knight",
        "version": "8.8.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/7e/c1/70/7ec1702c-6316-09a7-7848-4b6d12177776/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅Mở khóa nhân vật,Skin\n✅ Vô hạn kim cương\n✅ Vô hạn cá\n✅ Vô hạn năng lượng\n✅ Bất tử\n✅ One hit\n✅ Không thời gian hồi chiêu",
        "download_url": "https://drive.google.com/file/d/1Rg5sdIdKoLOaNsc3FifE-LSgjgyVXOaX/view",
        "updated_at": "2026-11-22",
        "size": "511.78 MB"
    },
    {
        "title": "Rodeo Stampede",
        "version": "4.27.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/12/95/9e/12959e43-4165-c469-4457-6e0b01f93995/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Free Shop",
        "download_url": "https://drive.google.com/file/d/1DidjDUociv3X1Q-23Cl402fKGjZ8tnHT/view",
        "updated_at": "2026-11-22",
        "size": "165.78 MB"
    },
    {
        "title": "Nightfall Kingdom Frontier TD",
        "version": "1.1.302",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ed/a3/4c/eda34caa-a643-62d2-ff61-64d607e8adea/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ No Ads\n✅ Bất tử \n✅ Vô hạn tiền tệ \n✅ Vô hạn tiền trong trận   ",
        "download_url": "https://drive.google.com/file/d/1csIAVW5CmxxniAEn3lXzH0XgHOZIbCkH/view",
        "updated_at": "2026-11-22",
        "size": "182.32 MB"
    },
    {
        "title": "Epic_Stickman",
        "version": "1.0.93",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c4/76/3c/c4763c82-584b-e805-020c-32d7b374517b/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅  Vô hạn tiền tệ ( Có thể chi tiêu dù không đủ )\n✅ Free Shop",
        "download_url": "https://drive.google.com/file/d/17X4U3ROdtS0aYEwRgEpsY9AMxBe1TeYs/view",
        "size": "150MB",
        "updated_at": "2026-11-22"
    },
    {
        "title": "Hungry Shark World",
        "version": "8.4.2",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5d/75/12/5d75120f-2cc5-b736-e6a9-40566e83661f/AppIcon-1x_U007emarketing-0-7-0-0-85-220-0.png/512x512bb.jpg",
        "description": "✅  No Ads\n✅ Tiền xu không giới hạn\n✅ Đá quý không giới hạn\n✅ Ngọc trai không giới hạn\n✅ Boost không giới hạn\n✅ Mở khóa Season Pass",
        "download_url": "https://drive.google.com/file/d/1fi3xKhMlYRkmde6Qmf2QhG1oQfZKGzJt/view?usp=drivesdk",
        "updated_at": "2026-11-22",
        "size": "156.45 MB",
        "fake_downloads": 944571
    },
    {
        "title": "Quack Bag: Duck Mafia",
        "version": "1.352.273",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c1/3e/b2/c13eb277-502c-ec93-3ae9-d33d9043691e/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Bất tử\n✅ Gói No Ads\n✅ Gói speedX2\n✅ Gói Season VIP\n✅ iGG ( Mọi tài nguyên giá trị i8 )",
        "download_url": "https://drive.google.com/file/d/1STUqLB5xeoRRkvFLi-Dt76BwCxRUS5BT/view",
        "updated_at": "2026-11-22",
        "size": "205.08 MB"
    },
    {
        "title": "Stick War: Legacy",
        "version": "2026.1.1761",
        "image": "https://st.gamevui.vn/images/image/2024/08/24/stick-war-legacy-300.jpg",
        "description": "✅Vô hạn Kim Cương\n✅Vô hạn Item\n✅Tạo Quân 0 Vàng \n✅Tăng Giới hạn quân \n✅One Hit archer ",
        "download_url": "https://drive.google.com/file/d/1svoWThcXcWQ1Hc9irgWFlADOdkbKx3Fh/view",
        "updated_at": "2026-11-22",
        "size": "87.90 MB",
        "fake_downloads": 994571
    },
    {
        "title": "Subway Surf",
        "version": "3.71.10",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a8/b6/e0/a8b6e04c-f6f4-d418-2e8d-1bdb519f510b/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "description": "✅ Free Shop ( tài nguyên ) \n✅ Free Shop ( tiền mặt )\n✅ Vô hạn tiền tệ\n✅ Đóng băng tiền tệ\n✅ Mở khóa trang phục,ván\n✅ Chạy xuyên vật thể\n✅ Nhảy mất kiểm soát\n✅ Bất tử\n✅ không vấp\n✅ Bay phản lực vô hạn\n✅ Thay đổi làn tức thời\n✅ Cam theo sau\n✅ Sức mạnh vô hạn\n✅ Hồi sinh Free",
        "download_url": "https://drive.google.com/file/d/1pbPbHhKlvAKWbWNx_ODgO5zce5u7RjHY/view",
        "updated_at": "2026-11-22",
        "size": "215.40 MB",
        "fake_downloads": 964571
    },
    {
        "title": "Bowmasters - Multiplayer",
        "version": "11.7.5",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/bd/a2/eb/bda2ebb7-4938-704f-daa8-8356837ea871/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅  No Ads ( unlock chức năng vip )\n✅  Aim line\n✅  Mở khóa Season Pass\n✅  Vô hạn vàng \n✅  Vô hạn Kim cương \n✅  Vô hạn Tickets\n✅  Mở khóa All nhân vật ",
        "download_url": "https://drive.google.com/file/d/1l4p7g919GTZMPn9oAPAlD5iXkAB1Niph/view",
        "updated_at": "2026-11-22",
        "size": "205.08 MB"
    },
    {
        "title": "Galaxy Defense",
        "version": "1.2.2",
        "image": "https://play-lh.googleusercontent.com/iMM8U6VUiwW4J1r6_oWMgkG_iK2Q_Xv5lUV8Y7Aq6aQWVXmnaToWmlxbzBsFe_XpPKY0=w480-h960-rw",
        "description": "✅ Vô hạn vàng \n✅ Vô hạn kim cương\n✅ Vô hạn năng lượng \n✅ Vô hạn mảnh (hive, railgun , firewheel, laser,  thunderbolt, ... )\n✅ Reset Lever\n\n❗ Nhớ đọc kỹ note trong menu để sống dai thành huyền thoại \n",
        "download_url": "https://drive.google.com/file/d/1ayPm_gyoFcA9rEzmGaXDRdkXPNG8Lk9g/view",
        "updated_at": "2026-11-22",
        "size": "126.89 MB"
    },
    {
        "title": "Brain Puzzle 3",
        "version": "1.1.3",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d9/10/47/d910471a-6dab-f930-9001-3d451d121904/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Unlimited Hint Prop\n✅ No Ads\n✅ Unlock Levels",
        "download_url": "https://drive.google.com/file/d/1GyAuQ_mf7ZnLQ970VmxH3-tLOolem0Fe/view",
        "updated_at": "2026-08-19",
        "size": "83.42 MB"
    },
    {
        "title": "Cats & Soup",
        "version": "5.4.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e1/08/63/e10863a3-162a-3773-45a2-75f0a88aed95/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Vô hạn tiền tệ\n✅  Free Shop",
        "download_url": "https://drive.google.com/file/d/1nS7XKm849nvb-_lPyZXCzt9R_1oPwQ5U/view",
        "updated_at": "2026-11-12",
        "size": "323.42 MB",
        "fake_downloads": 999971
    },
    {
        "title": "Hole.io",
        "version": "2.58.3",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1d/47/8e/1d478e70-cbb5-a324-0822-2772b6122c49/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  999999 Point\n✅  premium\n✅  Unlock all Skin\n",
        "download_url": "https://drive.google.com/file/d/10HsiyIiKqRJ4-ERELD2dnk3q7ooIELxf/view",
        "updated_at": "2026-11-09",
        "size": "205.08 MB"
    },
    {
        "title": "Paper.io 2",
        "version": "4.41.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9b/48/63/9b48631a-4774-48a9-9c27-4925bdb4e89d/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Vô hạn tiền tệ\n✅  Unlock Premium\n✅  Nhận Quà không cần xem ads",
        "download_url": "https://drive.google.com/file/d/1OqZibMqwNtKVpgw6g8siZF5mtciZ8UaP/view",
        "updated_at": "2026-11-09",
        "size": "323.42 MB"
    },
    {
        "title": "Tower Conquest",
        "version": "26.3.9",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/31/22/61/3122610b-06e4-cb0d-d9a1-0774b37b794d/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Gold, Gems không giới hạn ( có thể chi tiêu dù không đủ )\n✅  No Cooldown",
        "download_url": "https://drive.google.com/file/d/1XBIKCI_pxjdsvAi_AL3EPdxamfMxw4D_/view",
        "updated_at": "2026-11-01",
        "size": "170 MB"
    },
    {
        "title": "Sea Battle 2",
        "version": "4.2.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/de/53/cf/de53cf77-31d9-7190-f2ba-7034ccac7994/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Free Shop",
        "download_url": "https://drive.google.com/file/d/1Ja0jKsFPHS8v5aD-mjCkut8r0ivt3RJC/view",
        "updated_at": "2026-11-01",
        "size": "70 MB"
    },
    {
        "title": "Liên Quân Mobile",
        "version": "v1.64.11768577",
        "image": "https://play-lh.googleusercontent.com/gU0rhVqaGc8l1rV_cwmopYrn1J97S1t1kddMu-QE42M4tmzupO44lyIhAlTXF7PbQ5wFk9j6n9uLZc1R9_HV=w480-h960-rw",
        "image-demo": "https://tiptipios.github.io/ios/IMG_1270.jpeg",
        "description": "✅Map Full HD Ko che \n ✅Cam xa ( 3 chế độ) \n ✅Hiện until  \n ✅Hiện bổ trợ \n ✅Hiện Avatar \n ✅Hiện rank  \n ✅Hiện lịch sử đấu  \n  ✅ Kín = Bất tử ",
        "download_url": "https://www.mediafire.com/file/1d8yrxnqe8hfn0y/LQ%25E2%2580%25A2TipTip%25F0%259F%2590%25A7%25F0%259F%2590%25A7%25F0%259F%2590%25A7_1.64.11768577_1794065013.ipa/file",
        "updated_at": "2026-11-09",
        "size": "170 MB"
    },
    {
        "title": "The Battle Cats",
        "version": "15.7.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/eb/b9/f1/ebb9f146-c088-9b73-605a-8fb04432798a/AppIcon-en-1x_U007epad-0-1-85-220-0.png/350x350bb.jpg",
        "description": "✅  Tiền mặt không giới hạn\n✅  One hit\n✅  Vô hạn Food,Tickets ( nhận 1 ít )",
        "download_url": "https://drive.google.com/file/d/1PnhYvYi9XMefhMCytNrJ1J5NuuGUmHSd/view",
        "updated_at": "2026-11-05",
        "size": "157.36 MB"
    },
    {
        "title": "Galaxy Attack_ Alien Shooter",
        "version": "5.22.2",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a1/f9/5c/a1f95cb3-8e95-4ec2-2d0c-4facce2e8eaa/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "✅  Bất tử\n✅  Đạn luôn max\n✅  One hit\n✅  No ads\n✅  Không cần năng lượng\n✅ Tiến hóa đá\n✅ Tàu không giới hạn\n✅ Vé máy bay phụ\n✅ Điểm kết thúc\n✅ Điểm công nghệ\n✅ Overload Ball\n✅ Ma trận Max\n✅ Vàng hồi sinh\n✅ Hồi sinh không giới hạn\n✅ Campain Revive Chi phí vàng - Kiếm bằng vàng\n✅ Đá quý hồi sinh - Kiếm bằng đá quý\n✅ Vàng chi phí hồi sinh vô tận - Kiếm bằng vàng\n✅ Chi phí nâng cấp tài năng - kiếm được bằng vàng\n✅ Battle Pass Premium\n✅ BP Premium & miễn phí\n✅ BP Premium & miễn phí Phần thưởng không giới hạn\n✅ Booster không giới hạn\n✅ Tất cả các mặt hàng sở hữu Chrono\n✅ Chrono Refresh [ Tắt sau khi nhận ]\n✅ Trang phục đã được mở khóa",
        "download_url": "https://drive.google.com/file/d/1_Dd_EzKgN8lwQe-TZ0gESnMKPWgDoM8h/view",
        "updated_at": "2026-11-05",
        "size": "200.08 MB"
    },
    {
        "title": "TDS - Tower Destiny Survive",
        "version": "1.18.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4e/34/e4/4e34e459-3528-71dd-9128-92390875f643/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn tài nguyên\n✅ No Ads\n✅ Unlock Gói Speed\n✅ Unlock Gói Battle Pass\n✅ Bất tử",
        "download_url": "https://drive.google.com/file/d/10a3v3abyBKev1qmBZKffSYjKpeYN9HrD/view",
        "updated_at": "2026-11-05",
        "size": "165.78 MB"
    },
    {
        "title": "Hill Climb",
        "version": "1.73.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/70/1a/6b/701a6b39-81ee-6d74-1ea6-3889b580be1a/AppIcon-0-0-1x_U007emarketing-0-5-85-220.png/350x350bb.jpg",
        "description": "✅ Free Shop",
        "download_url": "https://drive.google.com/file/d/14591Jd_MUv9fDGryXpamtzFSTXjt4iRg/view",
        "updated_at": "2026-11-05",
        "size": "165.78 MB"
    },
    {
        "title": "Earn to Die Rogue",
        "version": "1.30.265",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/16/be/4b/16be4b2b-b844-8391-2bfd-b02656d77079/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Vô hạn tiền\n✅  Vô hạn vàng\n✅  Mã thông báo kỹ năng không giới hạn",
        "download_url": "https://drive.google.com/file/d/1o8xa4WZjANE7zAv3h7wNFYrbVarhM2zs/view",
        "updated_at": "2026-11-05",
        "size": "182.32 MB"
    },
    {
        "title": "Locket Gold",
        "image": "https://play-lh.googleusercontent.com/eRZLg00mAQGayCrFjDBklPIpW3qFHcmUs8PUQA4z7hVe-cDKMcRqecVHONAIexJGJZM",
        "description": "✅  Unlock Vip ",
        "download_url": "https://oklink2.online/dni95",
        "version": "2.71.0",
        "updated_at": "2026-11-01",
        "size": "96Mb"
    },
    {
        "title": "Temple Run 2",
        "version": "1.137.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/07/49/82/074982f2-2fe7-74e1-5aba-a45bdc7e51a7/AppIcon-1x_U007emarketing-0-9-0-0-85-220-0.png/100x100bb.jpg",
        "description": "✅ Đóng băng tiền tệ\n✅ Auto chạy ( bất tử )\n✅ Nam châm vô hạn\n✅ No ads",
        "download_url": "https://drive.google.com/file/d/1nvo8UxOm3mOU3eeAactL7cRJWAn24ZTb/view",
        "updated_at": "2026-11-01",
        "size": "122.93 MB",
        "fake_downloads": 934571
    },
    {
        "title": "Bloody Harry",
        "version": "2.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/5c/a7/b7/5ca7b7b7-8d8c-34d7-408c-56c95e37a7d9/pr_source.jpg/350x350bb.jpg",
        "description": "✅ Free Shop \n✅ iGG ",
        "download_url": "https://drive.google.com/file/d/1WN-K9PdI96eJE_DEA9dZ3czOg60xJ1Ye/view",
        "updated_at": "2026-07-26",
        "size": "323.42 MB"
    },
    {
        "title": "Rogue Legend",
        "version": "0.631",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/df/1e/7d/df1e7d7f-985b-b58c-b843-485f7b64c1b4/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅Bất tử\n✅Damage ( 1b )\n✅Skip Battle\n✅ Unlock Vip",
        "download_url": "https://drive.google.com/file/d/1zKsys3r2rDe4IJptzqoN0DC-eYhssmcs/view",
        "updated_at": "2026-11-01",
        "size": "323.42 MB"
    },
    {
        "title": "Hungry Shark Evolution",
        "version": "14.6.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/78/4b/ff/784bffc0-fd69-bf5f-d467-c79c4709aaff/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
        "description": "✅  No Ads\n✅  Vô hạn tiền\n✅  Bất tử\n✅  Boost Không giới hạn",
        "download_url": "https://drive.google.com/file/d/1KszpGHm0KU5QBPVugjjwQZli-h22I17n/view",
        "updated_at": "2026-11-01",
        "size": "195.31 MB"
    },
    {
        "title": "Gtok ",
        "version": "2.2.2",
        "image": "https://img.utdstc.com/icon/32d/af5/32daf5ad34af15eb8ea853325ec1838574e3a6d572c204950d42471cc2ceba94:200",
        "description": "✅ Đổi nền Tiktok \n✅ ko quảng cáo \n✅ Và nhiều chức năng khác",
        "download_url": "https://www.mediafire.com/file/e97bydfyzydvhp9/gtok_2.2.2.ipa/file",
        "updated_at": "2024-03-24",
        "size": "400 Mb"
    },
    {
        "title": "Township",
        "version": "27.0.1.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/87/db/2a/87db2a7f-76ef-ed49-7163-09efdfab9da7/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
        "description": "✅  Đóng băng tài nguyên",
        "download_url": "https://drive.google.com/file/d/1YuAVc4mldY6OISivmXWRN7D2cpHz2hNF/view",
        "updated_at": "2026-08-19",
        "size": "168.93 MB"
    },
    {
        "title": "Truckers of Europe 3",
        "version": "0.70.64",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/2d/90/0d/2d900dfa-1e89-3998-bf95-524341039b89/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Vô hạn tiền tệ \n✅  Rơ-moóc Bất Tử \n✅  Lever 9999\n✅  no ads ",
        "download_url": "https://drive.google.com/file/d/1AAvBv5n10a0YFx834mNqUyYqm5FjPYiy/view",
        "updated_at": "2026-08-11",
        "size": "756.10 MB"
    },
    {
        "title": "Shadow War",
        "version": "1.0.72",
        "image": "https://play-lh.googleusercontent.com/1kr-A_8Jo0wwYb1rJguJJNLCylRlVvS8djvBiGPV9nwQkQ5F8cZyfujhGkV5ya41yFL7=w480-h960-rw",
        "description": "✅  Vô hạn tiền tệ ( tăng khi dùng )\n✅  Bất tử",
        "download_url": "https://drive.google.com/file/d/1YOa71Jd4b9_ef8lL6mb4wjNz9KccmV8G/view",
        "updated_at": "2026-08-11",
        "size": "136.21 MB"
    },
    {
        "title": "CarX Street",
        "version": "1.20.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/98/46/92/98469264-32f1-ce97-8c26-0963c092db4e/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Unlimited Gold,Cash\n✅ Unlimited Fuel\n✅ Unlimited Nitro\n✅ Max lever ( nhận 1 ít )",
        "download_url": "https://drive.google.com/file/d/1gnG4-1hZiJ3mjmD8AsWZkz496vhQcTqh/view",
        "updated_at": "2026-07-30",
        "size": "5174.66 MB",
        "fake_downloads": 9999994
    },
    {
        "title": "Shadow Fight 2",
        "version": "2.46.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/fc/f3/ce/fcf3ced6-cdbd-fd52-1716-d82532ed2534/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn vàng\n✅ Vô hạn ruby\n✅ Vô hạn năng lượng \n✅ Lever Max",
        "download_url": "https://drive.google.com/file/d/1ebbBnfpzHj8Fius0I2cX88wDUV6gaV2p/view",
        "updated_at": "2026-07-26",
        "size": "130.42 MB",
        "fake_downloads": 984571
    },
    {
        "title": "Bus Simulator : Ultimate",
        "version": "2.2.9",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/25/de/eb/25deeb2c-57c4-d612-36eb-c17f6957998a/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅  Vô hạn tài nguyên ( tiền,vàng )\n✅  Unlock Premium\n",
        "download_url": "https://drive.google.com/file/d/1W2Wtda5AXTYHtShP40u12LyNFOXk_zNT/view",
        "updated_at": "2026-07-26",
        "size": "1171.29 MB",
        "fake_downloads": 9999993
    },
    {
        "title": "Hungry Dragon",
        "version": "5.7.3",
        "image": "https://static.apkmody.com/play-lh.googleusercontent.com/aw6eyAWzs7mfa2OKwIDWobfpXbPEw1dwPu4hcuFYt0KmXp_XTXgBCUx7sWEUOv4NIg",
        "description": "✅Tiền tệ không giới hạn \n \n✅ Chi phí hồi sinh 0 \n✅ Booster ko giới hạn ✅ Tăng khoảng cách ăn \n✅ No ads",
        "download_url": "https://drive.google.com/file/d/1P9WlUY5hq_30ovJtH5QgJmdx0JkwBZvp/view",
        "updated_at": "2026-04-21",
        "size": "280.61 MB"
    },
    {
        "title": "8 Ball Pool",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/30/fb/a1/30fba1ed-46d7-bc92-8e1d-318a92f81d0f/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Dự đoán đường bóng\n✅  cài song song bản gốc",
        "download_url": "https://oklink.cfd/BNq71",
        "version": "56.17.1",
        "updated_at": "2026-01-25",
        "size": "99.17 MB"
    },
    {
        "title": "Builda ( Câu Cá Vạn cân ) ",
        "image": "https://modfyp.com/uploads/2025/11/cau-ca-van-can-apk.webp",
        "description": "✅  iGG ( giá trị Double)\n✅  Speed \n\nHướng dẫn\nB1: tìm giá trị ( Lv, cá,.. )\nB2: làm thay đổi tăng hoặc giảm \nB3:  tìm lại giá trị thay đổi \nB4: thay đổi tuỳ thích \nB5: câu 1 con cá bất kỳ \nB6:  thoát game vào lại ( Lụm )",
        "download_url": "https://oklink.cfd/eV6",
        "version": "1.62.2",
        "updated_at": "2025-11-28",
        "size": "170 MB"
    },
    {
        "title": "Trường Sinh Pháp",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9b/09/b5/9b09b593-3cf7-5232-2d3c-62555275d9c7/AppIcon-1x_U007emarketing-0-7-0-85-220-0.png/512x512bb.jpg",
        "description": "✅ Vô hạn tài nguyên\n✅ Free Shop",
        "download_url": "https://oklink.cfd/o4Hb",
        "version": "1.7.3",
        "updated_at": "2025-07-07",
        "size": "188.17 MB"
    },
    {
        "title": "Good Coffee",
        "version": "1.1.10",
        "image": "https://play-lh.googleusercontent.com/x1idEcdmK8freWt2CfTe_BN5al9GmsDBKZBwC8JtO31ag2z8s82EPmcoAIGHZ19vzA=w480-h960-rw",
        "description": "✅ Vô Hạn Tiên Tệ\n✅ Vô Hạn Kim Cương\n✅ Vô Hạn Năng Lượng\n✅ All Shop Đc Mở Khoá Và Nâng Cấp\n✅ Vô Hạn Điểm Bia\n✅ Mở Khoá Trang Trí\n✅ Mở Mô Hình\n✅ Mở Nâng Cấp Máy\n✅ Nhận Phần Thưởng Hằng Ngày\n✅ Uống Hoàn Hảo",
        "download_url": "https://drive.google.com/file/d/1XZFFtyv3nKS_KToUsTsXTDVBNTELlFg2/view",
        "updated_at": "2025-06-17",
        "size": "215.47 MB"
    },
    {
        "title": "Plant Power - Fruit Showdown",
        "version": "7.7.2",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/0f/5d/21/0f5d210b-a508-517e-ec63-c3a5c4844389/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ No ads - phần thưởng miễn phí\n✅ Vô hạn kim cương\n✅ Vô hạn vàng\n✅ Vô hạn năng lượng\n✅ Chìa khóa - Bạc vàng\n✅ Mở Khóa Hero Basic\n✅ Mở khóa Vũ khí\n✅ Mở khóa Tường\n✅ Mở khóa GamePlay\n✅ Tăng tốc Thẻ hoạt động\n✅ Thẻ tăng cấp vũ khí\n✅ Thẻ tăng cấp Hero Basic\n✅ Skip Qua màn nhanh - Giết 1 quái vật\n✅ Cấp độ và Trạng thái anh hùng huyền thoại, cơ bản [ ATK CD CRITI ETC ]\n✅ Cấp độ và trạng thái vũ khí [ ATK KỸ NĂNG CD CHÍNH XÁC HP V.V. ]",
        "download_url": "https://drive.google.com/file/d/1WfQNPThSGSdd4Z34bcVq1KxFF15A-1V7/view",
        "updated_at": "2025-06-17",
        "size": "125.26 MB"
    },
    {
        "title": "Snake.io ",
        "version": "1.21.6",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/e3/bc/ab/e3bcab99-c84e-0df4-ee1a-c93d1063e4c6/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ No ads\n✅ Mở khóa All Skin\n✅ Có thể di chuyển qua vùng giới hạn\n✅ Bất tử\n✅ Hồi sinh không giới hạn\n✅ Ăn kích thước lớn hơn\n✅ Kích thước Boss nhỏ\n✅ Boss HP 1\n✅ Ăn nhận nhiều hơn\n✅ Tăng Bán kính ăn\n✅ AI ngu ngốc",
        "download_url": "https://drive.google.com/file/d/150UHlXEcrotLbo2eETx4WyUoTaIWFdN9/view",
        "updated_at": "2025-06-17",
        "size": "98.77 MB"
    },
    {
        "title": "Nighty Knight: Frontier War TD",
        "version": "1.0.61",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/6f/a7/9e/6fa79e46-097e-a25b-ae83-6424da384101/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Đóng băng tiền tệ, tài nguyên\n✅ Chi phí năng lượng 0\n✅ Chiến dịch\n✅ HP,DMG\n✅ trang bị\n✅ Tiền bạc và chi phí tháp\n✅ Kẻ thù tối đa 1\n✅ Kẻ thù đóng băng",
        "download_url": "https://drive.google.com/file/d/1P_eQq5lN-odp74wTBVbInPrpjmtnwRLI/view",
        "updated_at": "2025-06-04",
        "size": "230.05 MB"
    },
    {
        "title": "Summoners Greed ",
        "version": "1.94.2",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/82/2d/cd/822dcd56-af89-8ea5-0685-7b3e5b6d77cc/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅Vô hạn tài nguyên",
        "download_url": "https://drive.google.com/file/d/1Vvmzbd5m5YDL-J7tPsvWavgbOcsjSjrq/view",
        "updated_at": "2025-06-04",
        "size": "185.15 MB"
    },
    {
        "title": "Angry Birds 2",
        "version": "3.28.2",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThZkcK-xN5tNZ4a6-8F3_fOs5JBp_kG9rAug&s",
        "description": "✅ Tài nguyên vô hạn ( sài 1 ít )",
        "download_url": "https://drive.google.com/file/d/1RU2K4nk4wnrzUrdj3qCB24hYg6FbMgkp/view",
        "updated_at": "2025-06-04",
        "size": "313.62 MB",
        "fake_downloads": 974571
    },
    {
        "title": "Tap Tap Fish - AbyssRium",
        "version": "1.84.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c1/b2/ae/c1b2aeea-e36a-46f3-6a83-91044c8421b8/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Đóng băng tài nguyên",
        "download_url": "https://drive.google.com/file/d/1sl3SLL6JKHuUXBm9sTW-wH8g4atE5ith/view",
        "updated_at": "2025-06-04",
        "size": "437.39 MB"
    },
    {
        "title": "My Talking Tom Friend",
        "version": "25.2.1",
        "image": "https://play-lh.googleusercontent.com/f4vvN2G_t_ZK5OJ5jqy9wqn3_okPiOQJXNLg747Ofixrc7zwM9YzunN84Dg60E0anA=w480-h960-rw",
        "description": "✅ Vô hạn tiền tệ",
        "download_url": "https://drive.google.com/file/d/1E93ylkDcmyt8YKayCFuQZ3WK4g0Nd4Gv/view",
        "updated_at": "2025-06-04",
        "size": "166.46 MB"
    },
    {
        "title": "Gardenscapes",
        "version": "8.8.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3f/e9/14/3fe914ee-2f35-98f4-6e8a-e0e148704cc2/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
        "description": "✅ Đóng băng sao\n✅ Vô hạn lượt di chuyển\n✅ Vô hạn mạng\n✅ Vô hạn Boosters",
        "download_url": "https://drive.google.com/file/d/1Hw9SoFQuNZaqpdQmZDVQ2Qpjh30tIZyt/view",
        "updated_at": "2025-06-04",
        "size": "188.17 MB"
    },
    {
        "title": "Homescapes",
        "version": "8.0.3",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/25/c4/5c/25c45ceb-b0d6-12f8-7b9b-fdf65cb0eea3/AppIcon-0-0-1x_U007emarketing-0-10-0-85-220.png/100x100bb.jpg",
        "description": "✅ Di chuyển vô hạn \n✅ Tăng cường vô hạn \n✅ Mạng vô hạn \n✅ Tiền vô hạn \n✅ Hoàn thành nhiệm vụ mà không cần Sao \n✅ Mở khóa Season Pass",
        "download_url": "https://drive.google.com/file/d/1aTaO11nvvo99ybZ7p0ZSu57qHjoHnGrt/view",
        "updated_at": "2025-06-04",
        "size": "181.38 MB"
    },
    {
        "title": "Dragon City",
        "version": "25.7.2",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ec/2c/be/ec2cbede-96e1-5449-26ee-8ea1874a8fb5/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
        "description": "✅  Luôn lượt bạn đánh  \n✅  Tự động chơi \n✅  Bất tử  \n✅ 1 Hit ",
        "download_url": "https://drive.google.com/file/d/1XXPJa2gXc2SLX7-p3aqXGndEo37Wxjph/view",
        "updated_at": "2025-06-02",
        "size": "135.83 MB"
    },
    {
        "title": "Mob Control",
        "version": "2.88.2",
        "image": "https://play-lh.googleusercontent.com/fYW81WEQjExj4VrCNcoWLJpn_YDRCTi_vdgwF7O61Th5715qbzopngJd7Ae2-ec-r24=w480-h960-rw",
        "description": "✅ Vô hạn coin,Skip ( tăng khi dùng )\n✅ Nhận Brick vô hạn (tắt khi hiện thắng thành công )\n✅ Nâng cấp không cần card\n✅ Card vô hạn",
        "download_url": "https://drive.google.com/file/d/1v0cNSRBD0KeGqu-y56QzT4JR1HRqT4_L/view",
        "updated_at": "2025-06-02",
        "size": "186.03 MB"
    },
    {
        "title": "Blade Idle",
        "version": "1.58.3",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/41/f4/ad/41f4ad39-30fd-f4a6-21f2-2814e199803f/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "✅Bất tử\n✅ Không có thời gian hồi chiêu\n✅ Thắng ngay lập tức\n✅ Dừng thời gian",
        "download_url": "https://drive.google.com/file/d/1JDsWs-IeRFZwP3IbCacgDO669SIe49_4/view",
        "updated_at": "2025-06-02",
        "size": "408.32 MB"
    },
    {
        "title": "Idle Bank Tycoon",
        "version": "1.58.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/6a/ba/29/6aba2959-c421-79d8-89c9-5f6fe764c469/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "description": "✅ Đóng băng tiền tệ",
        "download_url": "https://drive.google.com/file/d/1P8OfDbEG-sGBw6pIQsl27hjFfryCbSfb/view",
        "updated_at": "2025-06-02",
        "size": "126.65 MB"
    },
    {
        "title": "Travel Town",
        "version": "2.12.1081",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c0/da/bb/c0dabbd4-1dab-fe1f-edb4-025c17552e09/NewAppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
        "description": "✅Năng lượng tăng khi dùng\n✅Ghép vật phẩm bất kì\n✅1 Kim Cương Mở rương\n✅1 Kim Cương Unlock Bubbles\n✅ Rơi Coin + bong bóng khi ghép",
        "download_url": "https://drive.google.com/file/d/1O9DVlLlcjwbtnJ3VYTI130ZYjtIDUWAi/view",
        "updated_at": "2025-06-02",
        "size": "152.38 MB"
    },
    {
        "title": "DungeonSlasher",
        "version": "0.736.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f1/e4/76/f1e4761b-7ab2-b56f-d1f2-17bb277adb77/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "✅ Never Die",
        "download_url": "https://drive.google.com/file/d/1Ff3zQfDJzVMOjDJl9gLtUkzV7W_Occtw/view",
        "updated_at": "2025-06-02",
        "size": "301.20 MB"
    },
    {
        "title": "Tap Titans 2",
        "version": "7.10.3",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/45/e0/fa/45e0fa81-2967-fcb6-48b0-80c96b61e8d2/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "description": "✅ Lên cấp miễn phí\n✅ Kỹ năng ko tốn Mana\n✅ Nâng cấp anh hùng được thuê miễn phí\n✅ Thêm tài nguyên khi dùng\n✅ Không có thời gian hồi chiêu kỹ năng\n✅ Bỏ qua các đợt tấn công\n✅ Quái vật có HP thấp\n✅ Đóng băng vàng\n✅ Đóng băng mana\n✅ Thu thập phần thưởng không có quảng cáo",
        "download_url": "https://drive.google.com/file/d/1Ikkb5uGTi4wkHjhyWYNGOk6mSXvHOhE5/view",
        "updated_at": "2025-06-02",
        "size": "175.41 MB"
    },
    {
        "title": "Arcana Blade : Idle RPG",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/87/49/c8/8749c82f-2d03-e4e2-2953-6e704a1620b2/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "✅ Bất tử",
        "download_url": "https://drive.google.com/file/d/1e5XVgEZJ8R-t-VeRlY8tk-gb9c-OpVYb/view",
        "version": "1.7.21",
        "updated_at": "2025-06-02",
        "size": "469.20 MB"
    },
    {
        "title": "Archers Survivor ",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/56/fb/80/56fb802b-1c40-ea4d-3862-70c018576730/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
        "description": "✅Vô hạn tài nguyên\n✅ Vô hạn tiền tệ",
        "download_url": "https://drive.google.com/file/d/1B0eAzq1bU4ngXGpJCC4BdUyRWtV3DofZ/view",
        "version": "1.0.1",
        "updated_at": "2025-06-02",
        "size": "91.62 MB"
    },
    {
        "title": "Jurassic World",
        "version": "1.82.18",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5f/42/c7/5f42c789-d4bc-1d1c-e6bd-f55d80881851/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/512x512bb.jpg",
        "description": "✅ Đóng băng tiền tệ\n✅ Gói đặc biệt không giới hạn\n✅ Tiến hóa luôn thành công\n✅ Nuôi cấp độ tối đa tức thời\n✅ Chi phí tăng tốc miễn phí\n✅ Vip",
        "download_url": "https://drive.google.com/file/d/1fIdNfsL_lLOy5jWE5DKzCIj6l9Gya-xK/view",
        "updated_at": "2025-05-31",
        "size": "909.87 MB"
    },
    {
        "title": "Cat Mine",
        "version": "2.5.3",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/bd/f5/f9/bdf5f998-7ed7-ec48-eab7-bca7c71d40a2/AppIcon-1x_U007emarketing-0-7-0-85-220-0.png/100x100bb.jpg",
        "description": "✅Tiền tệ không giới hạn → Chi tiêu/Lợi nhuận \n✅iGG",
        "download_url": "https://drive.google.com/file/d/1_rgT4aXqA5nV1F-IDqLIhYy1XlegzQ1H/view",
        "updated_at": "2025-05-31",
        "size": "152.12 MB"
    },
    {
        "title": "Abyss - Dungeon Action",
        "version": "2.30",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKZZh6e-xRcsSpIhFeMvh6ZW_qhcMQVMV-yA&s",
        "description": "✅ Tăng tầm đánh\n✅ Quái ngu\n✅ Luôn đánh combo\n✅ Đánh nhanh",
        "download_url": "https://drive.google.com/file/d/1UeNwH1PVLkQejFTdVrRIYUp1e6aMO6yI/view",
        "updated_at": "2025-05-31",
        "size": "1.15 GB"
    },
    {
        "title": "Fortias Saga_ Action Adventure",
        "version": "1.0.81",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/bb/7b/1b/bb7b1b16-ca82-1ec5-2b02-5fd2583f3a7e/AppIcon-1x_U007emarketing-0-7-0-85-220-0.png/100x100bb.jpg",
        "description": "✅ Đóng băng tài nguyên\n✅ No Ads",
        "download_url": "https://drive.google.com/file/d/15aNW_7lTZreHslDE7QP2BdudhAxs2LBA/view",
        "updated_at": "2025-05-31",
        "size": "334.94 MB"
    },
    {
        "title": "The Demonized",
        "version": "4.6.0",
        "image": "https://play-lh.googleusercontent.com/DnTYf19gownL-mAemU_keT6t8OhGLtjxtNC8WbEwTCIa7Ix0xRpj058OhCHUO59Xjg",
        "description": "✅ 1 Hit \n✅ Bất tử \n✅ Quái ngu \n✅ Tốc đánh \n✅ Đóng băng tài nguyên",
        "download_url": "https://drive.google.com/file/d/1P7IG3c8cj4ToRYO3_uVK19XDfhcUo5A_/view",
        "updated_at": "2025-05-31",
        "size": "218.48 MB"
    },
    {
        "title": "Royal Match",
        "version": "29297",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9f/18/41/9f1841a2-16d7-3134-72bb-3080bde9bd42/AppIcon-1x_U007emarketing-0-7-0-0-85-220-0.png/100x100bb.jpg",
        "description": "✅Đóng băng Coins \n✅Đóng băng Lives  \n✅Đóng băng Stars \n✅Đóng băng Booster \n✅Đóng băng time \n✅Đóng băng moves \n✅Mở khóa huy hiệu VIP \n✅Mở khóa kiểu tên VIP \n✅Mở khóa khung VIP",
        "download_url": "https://drive.google.com/file/d/19ApFqI_eYOYpl6tsMbr-3wcG1DaZ9iO9/view",
        "updated_at": "2025-05-29",
        "size": "191.37 MB"
    },
    {
        "title": "Archers Online",
        "version": "25.0527.1607",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f7/54/5d/f7545d7e-3741-3e2d-e297-79f42c21ce43/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Đá quý không giới hạn -> Vào Archers Pass và bỏ qua một cấp độ.\n✅ Rương không giới hạn\n✅ Mở khóa tất cả vật phẩm Avatar\n✅ Đã bật Archers Premium Pass\n✅ Đã bật Vault Premium Pass\n✅ Không có quảng cáo",
        "download_url": "https://drive.google.com/file/d/1tMJZBJGvlFjJLTy27B2st0Y_0UoFCGXr/view",
        "updated_at": "2025-05-29",
        "size": "305.81 MB"
    },
    {
        "title": "Z Survivor",
        "version": "0.62",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b1/33/a8/b133a8e8-d4e3-cc19-b6c7-d1cfcc243ef3/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
        "description": "✅ Tài nguyên không giới hạn",
        "download_url": "https://drive.google.com/file/d/166F_i66NYUPVn5bgsJulE6kEnv6lS8XO/view",
        "updated_at": "2025-05-29",
        "size": "177.48 MB"
    },
    {
        "title": "Stick War: Saga",
        "version": "2025.4.1331",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/43/ed/e1/43ede11f-459d-37b3-f1e6-338c0b6cc863/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "Vàng vô hạn \n✅Mana không giới hạn \n✅Mở khóa Mọi thứ \n✅Không có thời gian hồi chiêu kỹ năng",
        "download_url": "https://drive.google.com/file/d/1-T6B5B8K6gD83pOv2J8qAbAe4scaY3CZ/view",
        "updated_at": "2025-05-26",
        "size": "317.97 MB"
    },
    {
        "title": "Dead Ahead",
        "version": "4.2.2",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/0d/03/33/0d0333ae-eb38-bed7-3db5-174750a78512/AppIcon-0-0-1x_U007epad-0-11-0-85-220.png/512x512bb.jpg",
        "description": "✅ Tiền tệ vô hạn\n✅ Vật phẩm vô hạn\n✅ Không có thời gian hồi chiêu\n✅ Bỏ qua cấp độ yêu cầu\n✅ No Reload\n✅ Đóng băng mana\n✅ Xuất hiện ngay lập tức\n✅ Đóng băng tiền tệ\n✅ Đóng băng các vật phẩm\n✅ Đóng băng nhiên liệu",
        "download_url": "https://drive.google.com/file/d/1Ewh8GwcI419Wsq7ztw6k_M5fCoqe-3IJ",
        "updated_at": "2025-05-26",
        "size": "102.48 MB"
    },
    {
        "title": "Blades of Brim",
        "version": "2.22.10",
        "image": "https://play-lh.googleusercontent.com/kTUUCCtvohUq6K0hY06XXJXBDVEQJ7n5dtxQ165Xj1WxlSG2-hO9gdmzNC3aPEpY-i0",
        "description": "✅ Vàng không giới hạn\n✅ Tinh chất không giới hạn",
        "download_url": "https://drive.google.com/file/d/1fYVbY9Uuf4jLpHXRMuSYoQR_FjT8X6at",
        "updated_at": "2025-05-26",
        "size": "163.00 MB"
    },
    {
        "title": "Hunter Raid _ Idle RPG",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e6/d7/9a/e6d79a49-41a2-b796-a98d-6b439277dfe4/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/512x512bb.jpg",
        "description": "✅  Vô hann tài nguyên\n✅  Đóng băng tài nguyên",
        "download_url": "https://drive.google.com/file/d/1Mh9A1Ml-k-7MYZicW7BOVHiO1PMMslsC",
        "version": "2.1.2",
        "updated_at": "2025-05-26",
        "size": "190.72 MB"
    },
    {
        "title": "Brick Out",
        "version": "25.0522.00",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/6e/89/54/6e895482-d490-2382-d8c7-f9aa3ca1d8da/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "description": "✅ Vô hạn Ruby \n✅ Hồi sinh miễn phí ",
        "download_url": "https://drive.google.com/file/d/1LzvvO8xn1v0H-vKGEPJA48bvgu6Hj46Q/view",
        "updated_at": "2025-05-26",
        "size": "79.74 MB"
    },
    {
        "title": "Pocket Land",
        "version": "0.112.2",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a8/4f/09/a84f098a-b7ee-2c6c-e3f7-b0d8516ca62d/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
        "description": "Đóng băng tiền tệ\n✅ Đóng băng tài nguyên\n✅ Nâng cấp mà không cần tài nguyên ( ko lạm dụng )",
        "download_url": "https://drive.google.com/file/d/14RF6spCB5Bl8MFPh858e_H5YlCHpOs6p/view",
        "updated_at": "2025-05-26",
        "size": "147.59 MB"
    },
    {
        "title": "Planet Smash",
        "version": "0.2.9",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1a/72/c8/1a72c88d-b1b9-d81c-3ae1-e16709e72e2d/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "description": "✅No Ads \n✅ Freeze Coins \n✅ Freeze Gems \n✅ Freeze Build Pieces \n✅ Unlimited Bombs",
        "download_url": "https://drive.google.com/file/d/1LYRxlIlWkSr17A_a_ffL_7ZJN0ZXf8eZ/view",
        "updated_at": "2025-05-26",
        "size": "85.18 MB"
    },
    {
        "title": "Survivor.io",
        "version": "3.9.4",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/89/ee/6c/89ee6cd1-d3fc-2aea-6fd7-0cfcf1258a2e/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "description": "✅ Bất tử \n✅ Không hồi chiêu",
        "download_url": "https://drive.google.com/file/d/1LhEQsJQR63ULftQ1Rb6F3NswTHxdyx2b/view",
        "updated_at": "2025-05-22",
        "size": "551.87 MB",
        "fake_downloads": 996571
    },
    {
        "title": "Candy Crush Soda",
        "version": "1.293.4",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/43/03/e0/4303e07e-8a82-2a3f-5662-b4692cfc510b/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
        "description": "✅ Di chuyển vô hạn \n✅ Mạng vô hạn \n✅ Booster vô hạn",
        "download_url": "https://drive.google.com/file/d/1jpOvWE_GCG6Em7i1NYSOaiV7w8brB0cn/view",
        "updated_at": "2025-05-22",
        "size": "132.54 MB"
    },
    {
        "title": "Eatventure",
        "version": "1.37.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3d/a8/b1/3da8b19c-ed0e-a03a-1e20-c56010d7a517/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Đóng băng tiền tệ ",
        "download_url": "https://drive.google.com/file/d/175mof5sXdpmrKf8EeRLHC-wowoov1teH/view",
        "updated_at": "2025-05-22",
        "size": "113.44 MB"
    },
    {
        "title": "Hero Raid Idle RPG",
        "version": "1.1.8",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8a/f6/e6/8af6e684-61de-d8cd-f257-2f7c7eacefae/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅  Vô hann tài nguyên\n✅  Đóng băng tài nguyên",
        "download_url": "https://drive.google.com/file/d/1BzOP-E34VZf5b-IlmR6KeKRZDGjiPll0",
        "updated_at": "2025-05-22",
        "size": "173.86 MB"
    },
    {
        "title": "Seven Hearts",
        "version": "1.3.351",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9f/d1/e0/9fd1e0aa-1094-5503-f779-19248c33c466/g_AppIcon-0-0-1x_U007emarketing-0-10-0-85-220.png/350x350bb.jpg",
        "description": "✅ Mana vô hạn\n✅ Tiền xu vô hạn\n✅ Luôn luôn thắng + luôn luôn 3 sao\n✅ Không thời gian hồi quân\n✅ Bất tử Tower Only",
        "download_url": "https://drive.google.com/file/d/1QdVMOVwyNR6hYAstRQm-uagKB5hi3ZRi/view",
        "updated_at": "2025-05-22",
        "size": "523.14 MB"
    },
    {
        "title": "Bloody Bastards",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/25/e0/8f/25e08fb8-7e1f-4ce6-c09d-16e6769facd5/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "✅ Tiền xu vô hạn\n✅ Kẻ thù ngu ngốc",
        "download_url": "https://drive.google.com/file/d/1FxM4q6UUQf1p2igsrj_bZDebXxX5sNbk",
        "version": "4.2.0",
        "updated_at": "2025-05-22",
        "size": "80.15 MB"
    },
    {
        "title": "Magic Tiles 3_ Piano Game",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/63/20/fa/6320fa65-47cd-a53c-8ee2-39b1950fdcef/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "✅ Vô hạn tiền tệ\n✅ Mạng không giới hạn\n✅ Tất cả các bài hát được sở hữu",
        "download_url": "https://drive.google.com/file/d/1h6f-k3UmTEy-tdDmMVHB4QR9qdm0ywBh",
        "version": "12.053.021",
        "updated_at": "2025-05-22",
        "size": "245.05 MB"
    },
    {
        "title": "Minecraft",
        "version": "1.21.81",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4c/31/0c/4c310c43-c812-d547-fe82-fde9d4b11be8/AppIcon-0-0-1x_U007emarketing-0-9-0-85-220.png/100x100bb.jpg",
        "description": "",
        "download_url": "https://drive.google.com/file/d/1cbqdvIh8LrlS6Vsr0DOiWQmvDRRxXof_/view",
        "updated_at": "2025-05-20",
        "size": "542.05 MB"
    },
    {
        "title": "CarX Highway Racing",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/bd/b6/bd/bdb6bd2c-3131-c82e-0a2f-c7204ab6a2f6/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "✅ Tiền tệ vô hạn\n✅ Nitro vô hạn\n✅ Nhiên liệu vô hạn\n✅ Sở hữu tất cả những chiếc xe",
        "download_url": "https://drive.google.com/file/d/1nRDjug1Dbk1cMYwXXrpiy5SjfhbBStZ7",
        "version": "1.75.5",
        "updated_at": "2025-05-20",
        "size": "484.77 MB"
    },
    {
        "title": "Dragons_ Rise of Berk",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/57/0d/2e/570d2e9b-13b6-f254-bb7d-02eb13a5cb4f/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/512x512bb.jpg",
        "description": "✅ Đóng băng tiền tệ\n✅ Mua hàng miễn phí\n✅ Câu lạc bộ Rider miễn phí",
        "download_url": "https://drive.google.com/file/d/1NwcF6_Us0w7hhlRese695-akWASSdWjd",
        "version": "1.96.7",
        "updated_at": "2025-05-20",
        "size": "617.27 MB"
    },
    {
        "title": "Fishdom",
        "version": "8.9.4",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/08/be/b2/08beb294-f60f-3014-0f21-c0ffc6a1f15f/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/100x100bb.jpg",
        "description": "✅ Di chuyển vô hạn\n✅ Boosters vô hạn\n✅ Mạng vô hạn\n✅ Vô hạn vàng,Gems \n✅ mua ngay cả khi ko đủ\n✅ Vô hạn voucher",
        "download_url": "https://drive.google.com/file/d/1vWJl_Nw3zfVfcVZ9ZTcpw7oT_ze5352y/view",
        "updated_at": "2025-05-19",
        "size": "175.81 MB"
    },
    {
        "title": "Turret Defense King",
        "version": "1.2.18",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c9/1b/47/c91b473c-6f87-db95-ec28-11a2411b521b/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ No Ads\n✅ Tăng phạm vi bắn\n✅ Tăng tốc bắn\n✅ Thắng nhanh ( chỉ có 1 địch )\n✅ Vô hạn coin trong trận ( tắt khi nâng cấp )\n✅ Vô hạn vàng ( hồi sinh để nhận )",
        "download_url": "https://drive.google.com/file/d/14icVybvdAhRA-kkOZiPAw0euF-E8Lb6O",
        "updated_at": "2025-05-19",
        "size": "83.87 MB"
    },
    {
        "title": "Rogue with the Dead_ Idle RPG",
        "version": "2.15.2",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/99/78/a9/9978a96d-d890-bbf1-511f-1a547d30d50d/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Đóng băng tiền tệ\n✅ Đóng băng Rương",
        "download_url": "https://drive.google.com/file/d/18m1iVuWfp1-C200EoM6CEo708e6JosrF",
        "updated_at": "2025-05-19",
        "size": "355.15 MB"
    },
    {
        "title": "Crown Rumble_ Idle Kingdoms",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/31/05/51/3105516b-6427-86c5-86b2-5793f0f9ac9a/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "✅ tiền tệ không giới hạn",
        "download_url": "https://drive.google.com/file/d/1Ntqku0aSvHeT83WpGuM-yUqBd7jLPVo_",
        "version": "1.16.0",
        "updated_at": "2025-05-19",
        "size": "191.95 MB"
    },
    {
        "title": "Angry Birds Dream Blast",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/49/20/bb/4920bb62-bc80-cf93-2805-53e726bd7844/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/512x512bb.jpg",
        "description": "✅ Vô hạn lượt di chuyển\n✅ Mạng không giới hạn\n✅ Boosters vô hạn",
        "download_url": "https://drive.google.com/file/d/19hPQ24Xu6Z9UlV2ed49mIqRfVeXU9px3",
        "version": "1.85.0",
        "updated_at": "2025-05-19",
        "size": "154.86 MB"
    },
    {
        "title": "Smashero",
        "version": "7.17.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b9/a1/94/b9a1945b-7d3f-99b6-a39e-80c6070569ad/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
        "description": "✅ God Mode\n✅ One-Hit Kill",
        "download_url": "https://drive.google.com/file/d/1SQT37KdXmJLPGWeEqk-buzLlhjxkyjY1/view",
        "updated_at": "2025-05-18",
        "size": "1.00 GB"
    },
    {
        "title": "Zombie Miner",
        "version": "2.221",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f1/39/04/f1390475-0bf1-47ae-49fa-9c4a5cccc329/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn tài nguyên ",
        "download_url": "https://drive.google.com/file/d/1sm8kqNHy__IkCVQt71n0cwVo4H_Jb6Ur/view",
        "updated_at": "2025-05-18",
        "size": "196.49 MB"
    },
    {
        "title": "Left to Survive: Zombie",
        "version": "7.5.3",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/4a/9f/3b/4a9f3bed-cfbe-e538-4054-a1c21d17d36e/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Không lây lan\n✅ Không có độ giật\n✅ One hit\n✅ Lựu đạn và bộ dụng cụ y tế không giảm\n✅ Không có thời gian hồi chiêu cho Lựu đạn và bộ dụng cụ chữa bệnh\n✅ Bất tử PvP/PvE\n✅ Trực thăng có tên lửa không giới hạn và không có thời gian hồi chiêu\n✅ Làm mát súng điện từ trực thăng\n✅ Mở khóa chương sớm\n✅ Mở khóa vũ khí để mua\n✅ Luôn có nhiều lần giết",
        "download_url": "https://drive.google.com/file/d/1fIX2ygMCWGeCD0HqGDii2vhJPpifMb9I",
        "updated_at": "2025-05-18",
        "size": "866.48 MB"
    },
    {
        "title": "Heroes vs. Hordes_ Survivor",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/89/a3/79/89a379b4-3f28-4958-69b2-1c4c2490b77c/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "✅ Tiền tệ + tài nguyên\n✅ Vô hạn vàng\n✅ Ch Unlocked [ Play All Off ]\n✅ Always Last Wave\n✅ Talents Cost 0\n✅ Hero DMG Only\n✅ HP & DMG - Chỉ cần trang bị, unquip\n✅ Kẻ thù đóng băng\n✅ Kẻ thù ATK không",
        "download_url": "https://drive.google.com/file/d/1_XP5gxPELBnedX9plwhk2wp3lm-MPeDm",
        "version": "3.9.0",
        "updated_at": "2025-05-18",
        "size": "498.27 MB"
    },
    {
        "title": "Slay Quest ",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cf/60/d0/cf60d06b-2f78-3bc8-480d-505b509d78e6/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "✅ Tài nguyên không giới hạn",
        "download_url": "https://drive.google.com/file/d/1Bw3_OkBFTsc9-l3uAEEpMeLxIjCF4Vjl",
        "version": "1.2.6",
        "updated_at": "2025-05-18",
        "size": "100.04 MB"
    },
    {
        "title": "Back Up GTA ( dân tổ,naruto )",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "description": "✅Back Up GTA ( dân tổ,naruto )\n  ✅ Lấy xe ✅ nhân vật ✅ máu ✅ tiền ✅ vũ khí ",
        "download_url": "https://drive.google.com/file/d/188i4e4Ju467TOsRjh9TtoaVcTeBSFn5k",
        "version": "1.0",
        "updated_at": "2025-05-17",
        "size": "0.06 MB"
    },
    {
        "title": "Back Up GTA ( boy phố )",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "description": "✅Back Up GTA ( boy phố ) ✅ Lấy xe ✅ nhân vật ✅ máu ✅ tiền ✅ vũ khí ",
        "download_url": "https://drive.google.com/file/d/1lEHpocSGnVigPlsABMNo7Kq3Ht3iD6R1",
        "version": "1.0",
        "updated_at": "2025-05-17",
        "size": "0.06 MB"
    },
    {
        "title": "GTA San F17",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/F17.jpg",
        "description": "✅Mod xe Full Dream  \n✅mod Nhân vật Boy phố   , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1vqTesp9Venw8MsIirkX0w41ygofZKXDR",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.85 GB"
    },
    {
        "title": "GTA San F16",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/F16.jpg",
        "description": "✅Mod xe Full sonic  \n✅mod Nhân vật Boy Phố  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1t-WvrJp7H7wzE0yMEEcylZJ16GyH5PPZ",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.98 GB"
    },
    {
        "title": "GTA San F14",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/F14.jpg",
        "description": "✅Mod xe  \n✅mod Nhân vật Boy Phố  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1oXxAkhbkGfKEQ95LhXSYakq9Np5ai_eZ",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "2 GB"
    },
    {
        "title": "GTA San F9",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/F9.jpg",
        "description": "✅Mod xe Full Wave  \n✅mod Nhân vật Boy Phố  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1-csAxJoVSNrkaO_CAr9eceoPaHyLsKOJ",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.91 GB"
    },
    {
        "title": "GTA San N17",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b2.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/N17.jpg",
        "description": "✅Mod xe Full Dream  \n✅mod Nhân vật Naruto  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1jVw8GTvmfqULAezhNn7Q3KzIpNvkPzPs",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.68 GB"
    },
    {
        "title": "GTA San N16",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b2.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/N16.jpg",
        "description": "✅Mod xe Full sonic  \n✅mod Nhân vật Naruto  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1j55vQDFFkjSOLR0w_r4j1zstKiNXLUTR",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.81 GB"
    },
    {
        "title": "GTA San N14",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b2.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/n14.jpg",
        "description": "✅Mod xe  \n✅mod Nhân vật Naruto  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1EtY8IsLGLhg_FyhbSjHwZAN-Xlsu98Hy",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.81 GB"
    },
    {
        "title": "GTA San N9",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b2.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/N9.jpg",
        "description": "✅Mod xe Full Wave  \n✅mod Nhân vật Naruto  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1atIGIDQ3lnXcZoFltkTIAGUKbR0S4gPY",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.81 GB"
    },
    {
        "title": "GTA San V17",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V17.jpg",
        "description": "✅Mod xe Full Dream\n✅mod Nhân vật dân tổ , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1JvVcfpQ-kq5QmFE_CxhlHkIQ4dfpbD4r&export=download&authuser=0",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.68 GB"
    },
    {
        "title": "GTA San V16",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/v16.jpg",
        "description": "✅Mod xe Full sonic  \n✅mod Nhân vật dân tổ , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1Hx7O0otojjxAh8AEbhl6SAGoT4revBPv&export=download&authuser=0",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.81 GB"
    },
    {
        "title": "GTA San V14",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V14.jpg",
        "description": "✅Mod xe  \n✅mod Nhân vật dân tổ , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1PjrDd9_TlDNO2kDExRiDAyL7yHqte2Nr&export=download&authuser=0",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.86 GB"
    },
    {
        "title": "Plant Survivor:Bang Bang",
        "version": "3.4.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/7e/49/09/7e49092a-3c5c-c174-a190-e756e22e5694/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn Xu bạc\n✅ Tăng Dame,hp,Lever\n✅ trang bị cây\n✅ Tiền tệ, tài nguyên vô hạn\n✅ Tắt sau khi nhận\n✅ Mở khoá avatar,khung\n✅ No ads",
        "download_url": "https://drive.google.com/file/d/1ECFokZ1m08_Ahn0dRqya_VQnr0GzVoyJ/view",
        "updated_at": "2025-05-17",
        "size": "197.53 MB"
    },
    {
        "title": "Skullgirls_ Fighting RPG",
        "version": "7.2.2",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/27/35/4f/27354fe2-db35-a8da-4de6-c94c04e326ad/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ One hit\n✅ Kẻ thù vô hiệu hóa\n✅ Năng lượng tối đa\n✅ Tự động giành chiến thắng\n✅ Không thời gian hồi Kỹ năng\n✅ Goals Claimed [ Free Pass Only ]",
        "download_url": "https://drive.google.com/file/d/10krkiEkoVqVqIqJgHNNLtcBFBoP3ZAC_",
        "updated_at": "2025-05-17",
        "size": "121.96 MB"
    },
    {
        "title": "Towerlands",
        "version": "3.6.2",
        "image": "https://play-lh.googleusercontent.com/dtxX2DQEdu14yr4J-Tin5JLVl7OQzr4GQwZHT3yVlWM0cpgBhdpIdBb53RIU8I8ji1Cj",
        "description": "✅ Vô hạn vàng\n✅ Vô hạn kim cương",
        "download_url": "https://drive.google.com/file/d/1hIFDrwM7VOLd6Vt37wdnpAvkyGJMBsuF/view",
        "updated_at": "2025-05-17",
        "size": "239.62 MB"
    },
    {
        "title": "PocketLove",
        "version": "2.15.4",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a9/22/77/a9227755-606c-e531-4761-d6862755ca2e/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅Vô hạn tiền tệ\n✅ Free Shop",
        "download_url": "https://drive.google.com/file/d/1tjcQkDvIhk6HtH51QIaVqz0G0ZBgxEKJ/view",
        "updated_at": "2025-05-17",
        "size": "210.16 MB"
    },
    {
        "title": "AdVenture Ages_ Idle Clicker",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b9/b7/45/b9b745d7-57fa-2491-dfcf-41c0352b607e/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Dân số vô hạn\n✅ Đá quý vô hạn\n✅ Vô hạn XP\n✅ Thẻ vô hạn",
        "download_url": "https://drive.google.com/file/d/1yCiBOrwYlOMerlGoFDcrDkWAxIQkWX1r",
        "version": "1.30.0",
        "updated_at": "2025-05-17",
        "size": "115.78 MB"
    },
    {
        "title": "Idle Brick Breaker",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/20/6b/78/206b7852-2229-1f8b-2a59-15c2eaf2f6d7/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Tiền mặt vô hạn\n✅ Đá quý vô hạn\n✅ Không đặt lại uy tín",
        "download_url": "https://drive.google.com/file/d/1xkhk8HOIWcUlL7HZRUBAPgATaIJJ3s1C",
        "version": "2.1.68",
        "updated_at": "2025-05-17",
        "size": "37.56 MB"
    },
    {
        "title": "Idle Factory Tycoon_ Business",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/4d/67/63/4d67637d-5dc3-937b-6918-912b77165f78/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
        "description": "✅ Tiền tệ vô hạn\n✅ Tiền mặt tức thời vô hạn",
        "download_url": "https://drive.google.com/file/d/1L5yndX-8xPieWsE6VdpJ9jPQVUTrjTXx",
        "version": "2.21.0",
        "updated_at": "2025-05-17",
        "size": "100.65 MB"
    },
    {
        "title": "Idle Taxi Tycoon_ Empire",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/4f/88/c0/4f88c06e-5a7f-7ad7-7814-24edb3717e71/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
        "description": "✅ Tiền tệ vô hạn\n✅ Không có thời gian hồi chiêu",
        "download_url": "https://drive.google.com/file/d/1ZP8Jqxxi531lr35JxAi815hs7U9GcRS4",
        "version": "1.20.0",
        "updated_at": "2025-05-17",
        "size": "106.74 MB"
    },
    {
        "title": "Race Master ",
        "version": "3.6.17",
        "image": "https://play-lh.googleusercontent.com/7x4TWM86ezxXupWVUj8Ta93eqzJt6eYUWkmbTgdSx5IDCPBstDN-59C1ewyLGMoxNno=w480-h960-rw",
        "description": "✅ Tiền tệ vô hạn \n✅ Tăng cường vô hạn \n✅ Nitro không giới hạn \n✅ Đóng băng AI",
        "download_url": "https://drive.google.com/file/d/1PzaciVMUKgIuQt657inNyUYnDgmSzubz/view",
        "updated_at": "2025-05-17",
        "size": "162.44 MB"
    },
    {
        "title": "GTA: SAN V2.2",
        "version": "2.02.07",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/IMG_9521.jpeg",
        "description": "✅Mod xe dream, khối phân lớn\n✅mod Nhân vật , Còi, Pô, cờ VN, cảnh sát \n",
        "download_url": "https://drive.google.com/file/d/1ffXKKLpTfx9yUWl00FTEr-6DjKRSSd4a",
        "updated_at": "2025-05-15",
        "size": "1.89 GB"
    },
    {
        "title": "GTA: SAN V2.1",
        "version": "2.02.07",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b2.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V2.1.jpg",
        "description": "✅Mod xe wave \n✅mod Nhân vật naruto  , Còi, Pô, Phóng , cảnh sát \n",
        "download_url": "https://drive.google.com/drive/folders/12CtCIqaHeHqvrN7ZDuWL68xaZ_X2NFie?usp=drive_link",
        "updated_at": "2025-05-15",
        "size": "1.89 GB"
    },
    {
        "title": "GTA: SAN V9",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V9.jpg",
        "description": "\n✅Mod xe wave \n✅mod Nhân vật dân tổ  , Còi, Pô ",
        "download_url": "https://www.mediafire.com/file/p3nayagmfn8q560/GTA-_SAN_V9_2.02.11_1690510670.ipa/file",
        "updated_at": "2025-05-15",
        "size": "1.86 GB"
    },
    {
        "title": "GTA: SAN V8",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V8.jpg",
        "description": "\n✅Mod xe wave \n✅mod Nhân vật dân tổ  , Còi, Pô ",
        "download_url": "https://www.mediafire.com/file/udjoy79o2tq7615/GTA-_SAN_V8_2.02.11_1688735560.ipa/file",
        "updated_at": "2025-05-15",
        "size": "1.86 GB"
    },
    {
        "title": "GTA: SAN V7",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V7.jpg",
        "description": "\n✅Mod xe wave,dream \n✅mod Nhân vật dân tổ  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1r5zLzz2lXWks7wpzM8Vjdj5_NBWwIkAz",
        "updated_at": "2025-05-15",
        "size": "1.86 GB"
    },
    {
        "title": "GTA: SAN V6",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/IMG_9525.jpeg",
        "description": "\n✅Mod xe Vario\n✅mod Nhân vật dân tổ  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1lghcNqPxRcrNXF6O_btl8Piy-txniDZ7",
        "updated_at": "2025-05-15",
        "size": "1.62 GB"
    },
    {
        "title": "GTA: SAN V5",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/IMG_9527.jpeg",
        "description": "✅Mod xe Vario,dream,wave \n✅mod Nhân vật  dân tổ , Còi, Pô",
        "download_url": "https://drive.google.com/file/d/1MwMTxxPnG8ptgXF89XchHhHDoaka4ejf",
        "updated_at": "2025-05-15",
        "size": "1.70 GB"
    },
    {
        "title": "GTA: SAN V4",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/IMG_9528.jpeg",
        "description": "✅Mod Full Khối phân lớn \n✅mod Nhân vật  dân tổ , Còi, Pô",
        "download_url": "https://drive.google.com/file/d/1UAefZmgijwfOEu23zTI8ynMPOUQJKeBe",
        "updated_at": "2025-05-15",
        "size": "1.68 GB"
    },
    {
        "title": "GTA: SAN V3",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V3.jpg",
        "description": "✅Mod xe dream,wave \n✅mod Nhân vật , Còi, Pô, phóng, cảnh sát ",
        "download_url": "https://drive.google.com/file/d/1NxbraoiVtHOYidgV8gy8qYpqgR0xJfha",
        "updated_at": "2025-05-15",
        "size": "2.01 GB"
    },
    {
        "title": "GTA: SAN V2",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/v2.jpg",
        "description": "✅Mod xe wave \n✅mod Nhân vật , Còi, Pô, phóng \n",
        "download_url": "https://drive.google.com/file/d/1GcTawRPTJmBdIXPzAZ59occkffbJVZe0",
        "updated_at": "2025-05-15",
        "size": "1.95 GB"
    },
    {
        "title": "GTA: SAN V1",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/v2.jpg",
        "description": "✅Mod xe wave \n✅mod Nhân vật dân tổ , Còi, Pô \n",
        "download_url": "https://www.mediafire.com/file/gna8q9ilan5gkf8/GTA-_SA_2.02.11_1690509724.ipa/file",
        "updated_at": "2025-05-15",
        "size": "1.95 GB"
    },
    {
        "title": "Fairy Village",
        "version": "1.5",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9c/bb/da/9cbbdad3-8beb-a760-0e0e-103346ff4b25/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Đá quý không giới hạn\n✅ Tiền không giới hạn\n✅ Pebble không giới hạn\n✅ Chủ đề không giới hạn\n✅ Trinkets không giới hạn\n✅ Mở khóa tất cả các bản đồ\n✅ Mở khóa tất cả các mặt hàng\n✅ Dân làng tối đa\n✅ Nhận tất cả các gói IAP",
        "download_url": "https://drive.google.com/file/d/1upLGSTiyFVDRIlAMk4OQxOZsbrTrmRPn/view",
        "updated_at": "2025-05-15",
        "size": "193.33 MB"
    },
    {
        "title": "CO-OP TD",
        "version": "1.3.2.",
        "image": "https://play-lh.googleusercontent.com/b_KVTRchvoiF0kiV8i7dS-LaB99jw-bTyKe2alDQvNoLgEQXBq-Ii-uw_4RtICR8Vl34=w240-h480-rw",
        "description": "✅ Vô hạn vàng\n✅ Vô hạn đá mana",
        "download_url": "https://drive.google.com/file/d/14c63UpTb7gQzv8y1wcxBc1ToU0WafMsx/view",
        "updated_at": "2025-05-13",
        "size": "186.71 MB"
    },
    {
        "title": "Great Conqueror 2: Shogun",
        "version": "2.4.2",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyWtJ8BSMJiO9AwBq8JrpZNheDU70CitoFzQ&s",
        "description": "✅ Vàng không giới hạn\n✅ Huy chương không giới hạn",
        "download_url": "https://drive.google.com/file/d/18OwfFIAw9k_opzj3M74WJl6DbwO1KJ8V/view",
        "updated_at": "2025-05-13",
        "size": "510.01 MB"
    },
    {
        "title": "Dinosaur Universe",
        "version": "44.0.0",
        "image": "https://play-lh.googleusercontent.com/6WGc1bHGjo-c3knn0adyn7zAvQQYDMfPiY6wJ3OUieCCLfTcLWIAzJJyux_nen4gQA=w240-h480-rw",
        "description": "✅ Tiền tệ không giới hạn\n✅ Bất tử",
        "download_url": "https://drive.google.com/file/d/1ksz-R-EEcTlLCqJoJjAcGcyniFGijWYS/view",
        "updated_at": "2025-05-13",
        "size": "168.81 MB"
    },
    {
        "title": "Endless Wander",
        "version": "2.3.3",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfLE6QjmX6sVR3ALYYwhM_v6SX_XLAiF5VZQ&s",
        "description": "✅ Luôn đủ tiền tệ",
        "download_url": "https://drive.google.com/file/d/10Xabhj_Z7eoM2rV1XpvbpxrPpx1eEiSM/view",
        "updated_at": "2025-05-13",
        "size": "325.72 MB"
    },
    {
        "title": "Tiny Fantasy",
        "version": "1.536",
        "image": "https://play-lh.googleusercontent.com/zs9s894dBDnqaVZyKotsm55RQ3aYU6CEYcHrhSXunLHXgtoYtYvDZnszFvExesn3f8w",
        "description": "✅ Bất tử\n✅ Mana ko giảm\n✅ Không thời gian hồi chiêu",
        "download_url": "https://drive.google.com/file/d/1O-CBGlzWfHgnQD9wSEMjCrETkjsvnV68/view",
        "updated_at": "2025-05-13",
        "size": "161.33 MB"
    },
    {
        "title": "Pal Go",
        "version": "0.3.66.",
        "image": "https://play-lh.googleusercontent.com/AIFJZkO77qOilY_RFcZpoMjNgPAzMigtowbIvZ0xoP_R52r7ouco9AyMghjGA53b5sjB",
        "description": "✅ Đóng băng tiền tệ\n✅ Mua ngay cả khi không đủ tiền\n✅ Tặng 500 Năng lượng tuyển dụng mỗi đợt\n✅ Luôn có thể di chuyển anh hùng\n✅ No Ads\n✅ Không có thời gian hồi chiêu tấn công",
        "download_url": "https://drive.google.com/file/d/1pMThwySm-U5C2KU9_VQAQKXIUE6e6MKS/view",
        "updated_at": "2025-05-13",
        "size": "215.21 MB"
    },
    {
        "title": "Monster Survivors",
        "version": "1.17.3",
        "image": "https://play-lh.googleusercontent.com/_FOAIM98qiFJHg9j0kVzd91UrdFzLFGnZtHrnbUlRbwqtzb5mwNIOOKBqEtLldyJrA",
        "description": "✅  Vô hạn tài nguyên",
        "download_url": "https://drive.google.com/file/d/1tyMNObqLV9xdW3OBDUYdwDkiyubAC1G-/view",
        "updated_at": "2025-05-12",
        "size": "260.26 MB"
    },
    {
        "title": "No Limit 2",
        "version": "2.2.3",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/10/e7/77/10e7774f-2f99-fe20-dd86-a0745f48bf61/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Unlock Vip\n✅  Vô hạn vàng\n✅  Vô hạn Tiền",
        "download_url": "https://drive.google.com/file/d/1PY21jAMiU7mWVqfYY8TlrJ6ZQ4dE04wO/view",
        "updated_at": "2025-05-11",
        "size": "563.02 MB"
    },
    {
        "title": "SUPERSTAR SMTOWN",
        "version": "3.24.5",
        "image": "https://play-lh.googleusercontent.com/5pFKl200wCzSClQpniVb-thFmWD502v0PrwTkjHCDN-aW1vO48wA35NZJrPtAltwWKE",
        "description": "✅ Không bao giờ mất kết hợp\n✅ Luôn luôn S.Perinf",
        "download_url": "https://drive.google.com/file/d/1rhqOyILNkuIRolrLadKnMQdVfyyrAgtE",
        "updated_at": "2025-05-11",
        "size": "161.69 MB"
    },
    {
        "title": "Meow Town",
        "version": "0.8.2.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/6e/8b/47/6e8b471c-fb14-5fc3-a5b5-8d5ae13e1b04/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn kim cương\n✅ Mở rộng kho\n✅ Vô hạn vàng\n✅ Bán vật phẩm\n✅ Đóng băng năng lượng",
        "download_url": "https://drive.google.com/file/d/1mAhoEgA01ZdwEiLCjsQqCCNe7D2a1ohk/view",
        "updated_at": "2025-05-11",
        "size": "74.26 MB"
    },
    {
        "title": "My Hot Pot Story ",
        "version": "4.7.2",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/35/f5/0b/35f50bcc-ccfa-859c-5cca-0deb0c400535/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/350x350bb.jpg",
        "description": "✅  Vô hạn tiền tệ ",
        "download_url": "https://drive.google.com/file/d/1cDKyNS3-j70XMfdpYem5UUZF6SRUKxlO",
        "updated_at": "2025-05-10",
        "size": "476.70 MB"
    },
    {
        "title": "Candy Crush Saga",
        "version": "1.302.0.",
        "image": "https://cdn.tgdd.vn/GameApp/3/220297/Screentshots/candy-crush-soda-saga-tro-choi-keo-ngot-logo-19-05-2020.png",
        "description": "✅ Di chuyển vô hạn \n✅ Mạng vô hạn \n✅ Booster vô hạn",
        "download_url": "https://drive.google.com/file/d/17bOwfqPT9O4dLSR0IQw5lnjI-UkYTaYN/view",
        "updated_at": "2025-05-10",
        "size": "106.69 MB",
        "fake_downloads": 934571
    },
    {
        "title": "Guardian War",
        "version": "0.2.626.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2e/90/35/2e903555-58fa-ac87-da04-abdafed4452a/AppIcon-1x_U007emarketing-0-7-0-85-220-0.png/100x100bb.jpg",
        "description": "✅ Damage Multiplier\n✅ Never Die\n✅ Add Resources",
        "download_url": "https://drive.google.com/file/d/16H7G7hn3pcLl5CyI4SnsVt8i0kkpCSFW/view",
        "updated_at": "2025-05-10",
        "size": "144.41 MB",
        "fake_downloads": 972571
    },
    {
        "title": "Lamar - Idle",
        "version": "227.0.0",
        "image": "https://play-lh.googleusercontent.com/MLQOxnlkMTcN_q8BLaXFPQt52r57svacX_wEUx4Kg9fAFtrjgg9r93KD9nMTljV74g",
        "description": "✅ Tiền mặt không giới hạn - khi bật thì ko nâng cấp 1 chỗ quá nhiều ( âm tiền )\n✅ Vàng không giới hạn",
        "download_url": "https://drive.google.com/file/d/1sB2Pjde21BKtdAKw18brK-z-7IyNsR30",
        "updated_at": "2025-05-09",
        "size": "112.96 MB"
    },
    {
        "title": "Zombie Streets",
        "version": "1.0.51.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d5/4d/38/d54d382d-09f7-7399-1645-289eb2cc4c7f/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "description": "✅ Vô hạn tài nguyên\n✅ Bất tử\n✅ One hit",
        "download_url": "https://drive.google.com/file/d/14g9NOWr1gtK-yxgIGUOmYb0KRgrYwcrg/view",
        "updated_at": "2025-05-09",
        "size": "140.93 MB"
    },
    {
        "title": "Merge Gardens",
        "version": "1.39.0.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/5a/5c/52/5a5c52f0-f55d-b373-51ef-4d9e7d5c8e48/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅Đóng băng tiền tệ",
        "download_url": "https://drive.google.com/file/d/1GclR9NwUAIJLmYbD11ahKyGez1h56_hZ/view",
        "updated_at": "2025-05-09",
        "size": "338.98 MB"
    },
    {
        "title": "House Flipper",
        "version": "1.521.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d4/c6/f8/d4c6f816-e7cd-c7f8-93fe-83bd5090e631/AppIcon-1x_U007emarketing-0-4-85-220-0.png/100x100bb.jpg",
        "description": "Tiền mặt không giới hạn -> Đổi Flipcoin lấy tiền mặt để kiếm được số tiền không giới hạn.\n✅ Flipcoin không giới hạn",
        "download_url": "https://drive.google.com/file/d/1GLhrTCJONYmh37ODMBOPLeXMaJRWdzWb/view",
        "updated_at": "2025-05-09",
        "size": "402.49 MB"
    },
    {
        "title": "Need for Speed No Limits",
        "version": "8.4.01",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a2/e4/ad/a2e4ad85-f028-f436-69a8-35a3fd6762bf/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/350x350bb.jpg",
        "description": "✅  Vô hạn Nitro\n✅  Không cảnh sát\n✅  Không Xe giao thông\n✅  Bất tử\n✅  Địch ngu\n✅  Không rung camera",
        "download_url": "https://drive.google.com/file/d/1wc89-uHiS_EwnQHAUgpBtluRwQjQ5kxj",
        "updated_at": "2025-05-08",
        "size": "2858.11 MB"
    },
    {
        "title": "Lumber Inc",
        "version": "1.11.6",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b6/ed/51/b6ed5191-21ab-9513-d899-26c2881d41eb/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Đóng băng tiền tệ",
        "download_url": "https://drive.google.com/file/d/1DnKxdwsA98km6gZj00tsbltQPCRikdeO/view",
        "updated_at": "2025-05-07",
        "size": "130.49 MB"
    },
    {
        "title": "Dead Trigger 2",
        "version": "2.4.0.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b6/46/f4/b646f4ae-5831-9dc0-3c88-314c3b8dd9b3/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/100x100bb.jpg",
        "description": "✅ Infinite Ammo\n✅ No Reload\n✅ God Mode\n✅ Infinite Consumable\n✅ Better Aim﻿",
        "download_url": "https://drive.google.com/file/d/16Z4z-gUOGAHq_S0C7KFXWPJ-qpnT4uLZ/view",
        "updated_at": "2025-05-07",
        "size": "641.66 MB"
    },
    {
        "title": "Cup Quest - Heros Journey",
        "version": "1.3",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/df/6b/69/df6b6988-6af4-5821-7c35-f069283b4928/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ one hit",
        "download_url": "https://drive.google.com/file/d/1NjOalk_EUYtMvLtXgpvpFG3_9gQipjIH",
        "updated_at": "2025-05-06",
        "size": "94.08 MB"
    },
    {
        "title": "Idle Dungeon Manager",
        "version": "1.7.6",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c3/22/68/c3226847-bd13-ebdd-96da-b36104456f34/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ No ads - Phần thưởng miễn phí\n✅ Đá quý đỏ\n✅ Tài nguyên\n✅ Mặt hàng\n✅ Sao",
        "download_url": "https://drive.google.com/file/d/1zYuFc00aagu8CRNb2kKJIb-dNCK9xNAC/view",
        "updated_at": "2025-05-06",
        "size": "208.02 MB"
    },
    {
        "title": "Tiny Defense - Tower Defense",
        "version": "0.3.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/68/c4/11/68c411cd-2dcb-64a4-501e-143eebef328a/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/256x256bb.jpg",
        "description": "✅ Tối đa tiền tệ\n✅ Tiền tệ chiến đấu\n✅ ATK\n✅ Tốc độ ATK",
        "download_url": "https://drive.google.com/file/d/1ZCWBQcAIJQop5dVmH5GGn26SM4RpcmNP",
        "updated_at": "2025-05-06",
        "size": "49.95 MB"
    },
    {
        "title": "CSR 2 - Realistic Drag Racing",
        "version": "5.7.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/11/48/7c/11487c5d-2e6b-344b-42d9-1704ae4a97be/AppIcon-1x_U007emarketing-0-11-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Vô hạn Gold\n✅ Vô hạn Tiền mặt\n✅ Vô hạn Chìa khóa\n✅ Đóng băng tiền tệ\n✅ Không tiêu thụ nhiên liệu\n✅ Giao hàng một phần ngay lập tức\n✅ Giao xe ngay lập tức\n✅ Tăng vàng khi dung\n✅ Tăng tiền mặt khi dùng\n✅ Chìa khóa tăng khi dùng\n✅ Mua All giá 1 vàng\n✅ Mua All với 1 tiền mặt",
        "download_url": "https://drive.google.com/file/d/1HpUrSfWFinb_h4lJOwK1V0jsoIrlaDDl",
        "updated_at": "2025-05-06",
        "size": "3103.92 MB"
    },
    {
        "title": "Subway City",
        "version": "1.23.0",
        "image": "https://play-lh.googleusercontent.com/vwddCx5I_iXVvnQdqLumCc_-65Orxep_iyTh5h4mdT-x0QWpXnQxGUTEbWLlHvpFoBQ",
        "description": "✅ Tài nguyên không giới hạn\n✅ Bất tử\n✅ Lever max\n✅ Điểm cao vô hạn\n✅ Mở khoá Nhân vật\n✅ Mở khoá ván lướt ( có thôi chứ không sài đc, nếu sài sẽ dính trường hợp người đi nhưng camera ở lại 😅 )\n✅ Nhảy liên tục ( tắt khi game over ) ✅ Game chỉ hỗ trợ ios trên 16.0",
        "download_url": "https://drive.google.com/file/d/11oSQBOjEMUC2uieLPMyOaxpUquDCXkr4",
        "updated_at": "2025-05-06",
        "size": "186.84 MB"
    },
    {
        "title": "Creatures of the Deep",
        "version": "2.68",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/fa/4d/c6/fa4dc68d-a675-5b95-4280-186bcccb70e7/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ VIP\n✅ Người dùng Alpha\n✅ Xổ số miễn phí\n✅ Kích thước kho 100\n✅ Chi phí nâng cấp âm\n✅ Chi phí nâng cấp 0",
        "download_url": "https://drive.google.com/file/d/1LZNR013vp5uU9LGRV1fiT5Mibfxwc4uD",
        "updated_at": "2025-05-04",
        "size": "163.78 MB"
    },
    {
        "title": "MeChat",
        "version": "4.33.1.",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzq518G6JsOOLHVJSryMxK0yyOyrelGNdLpg&s",
        "description": "✅Unlimited Gems ",
        "download_url": "https://drive.google.com/file/d/1d98ztIfDfKaioCt1BQFejbj2Cfh062p6/view",
        "updated_at": "2025-05-04",
        "size": "105.68 MB"
    },
    {
        "title": "Heroes Slime: Castle Defenders",
        "version": "1.4",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTxQRqS2C4UzPO8rPWEeRFaUYmvN2chxzPjg&s",
        "description": "✅ Vô hạn tài nguyên",
        "download_url": "https://drive.google.com/file/d/1ir9bCLFwPy7Aa5BzIE_xBX-kBqYV5An4/view",
        "updated_at": "2025-05-03",
        "size": "58.89 MB"
    },
    {
        "title": "Erythros Lite",
        "version": "24.02.25",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9a/6a/ec/9a6aec46-ef07-797f-9026-b975b7537236/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Health không giới hạn\n✅ Stamina không giới hạn\n✅ Thực phẩm không giới hạn\n✅ Nước không giới hạn\n✅ Bệnh không giới hạn\n✅ Kinh nghiệm không giới hạn",
        "download_url": "https://drive.google.com/file/d/14vAztXj3V_oILM-D2RHJqLCQNQrRs98P",
        "updated_at": "2025-05-01",
        "size": "56.30 MB"
    },
    {
        "title": "Asphalt 8",
        "version": "8.3.0.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ce/18/0d/ce180d99-b26c-f825-ba96-bab826e31c48/AppIcon-0-0-1x_U007emarketing-0-7-0-0-85-220.png/100x100bb.jpg",
        "description": "✅  Nitro vô hạn\n✅  Mở khoá all xe\n✅  Không giới hạn tốc độ\n✅  Không va chạm\n✅  Nhiệm vụ không yêu cầu rank\n✅  Mở khoá Season tag\n✅  High Stars Mastery",
        "download_url": "https://drive.google.com/file/d/1Fn0nmdoAwj1NpJ6tm66u8QxQGjQOo2fe/view",
        "updated_at": "2025-04-30",
        "size": "3396.87 MB"
    },
    {
        "title": "Car Parking",
        "version": "4.9.1.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/97/fd/ae/97fdae27-8f45-a476-7ac5-b1bd30255a92/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "✅ Free Shop",
        "download_url": "https://drive.google.com/file/d/1z-yagFuVRtj8shHDRFKulwytG86dhM_D/view",
        "updated_at": "2025-04-28",
        "size": "1456.45 MB",
        "fake_downloads": 992571
    },
    {
        "title": "Otherworld",
        "version": "2.9.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/48/94/96/48949628-44b8-0a7e-dc6f-815056e92d14/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Free shop",
        "download_url": "https://drive.google.com/file/d/1yNUdsQBgvNS1tPf-CQlUF3zkkGmoLLQr",
        "updated_at": "2025-04-26",
        "size": "529.55 MB",
        "fake_downloads": 964571
    },
    {
        "title": "Cats Mansion ",
        "version": "3.6.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/1e/49/32/1e4932ec-a566-c3f2-fe30-8820614dae08/AppIcon-0-0-1x_U007epad-0-85-220.png/350x350bb.jpg",
        "description": "✅ Luôn luôn đủ năng lượng\n✅ Năng lượng không giới hạn\n✅Mở khóa Thẻ đặc quyền\n✅ Mở khóa tất cả Avatar và Khung\n✅Đổi tên không giới hạn",
        "download_url": "https://drive.google.com/file/d/12WC76z04qI3qZHpnYAVSnHsXITxpOMma/view",
        "updated_at": "2025-04-26",
        "size": "260.56 MB"
    },
    {
        "title": "Five Hearts Under One Roof",
        "version": "1.0.3.",
        "image": "https://play-lh.googleusercontent.com/z0NdIS26E3liwiP6dufGJDc1oA97wCeRN_sxZaRcX1Bg3Ad6FSnJ7Gho-DNeijmK1LE=w240-h480-rw",
        "description": "✅ Thư tình không giới hạn & Mở khóa tất cả các cảnh\n✅ Mở khóa Tất cả các chương\n✅ Mở khóa Tất cả các ký tự xếp hạng",
        "download_url": "https://drive.google.com/file/d/1rpmfR5OlTNH3xTwJyoFTKB9waYuGo9rw/view",
        "updated_at": "2025-04-19",
        "size": "172.40 MB"
    },
    {
        "title": "Mini Soccer Star",
        "version": "1.57.",
        "image": "https://play-lh.googleusercontent.com/80NmYeQjdKL6Vr8UK0h9hrTWzeGL9-u5LyDCGb94cYIyOWrTXSid58yVM6WqHQRxZTc=s96-rw",
        "description": "✅ Vô hạn tiền xu\n✅ Vô hạn kim cương \n✅ Vô hạn năng lượng",
        "download_url": "https://drive.google.com/file/d/1HdsWz8hbIsZKOlyDBu0wllHvW9wbZk3I/view",
        "updated_at": "2025-04-19",
        "size": "99.85 MB"
    },
    {
        "title": "Tiny Tower",
        "version": "6.5.0.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/fc/c8/54/fcc85446-c109-b4cb-cddc-a05f5eb95eec/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "✅ Vô hạn tiền tệ\n✅ Vip",
        "download_url": "https://drive.google.com/file/d/1PPlfrHAYn-IzRwGfMSXN1c_8jdz5doiD/view",
        "updated_at": "2025-04-19",
        "size": "91.04 MB"
    },
    {
        "title": "My Supermarket Simulator 3D",
        "version": "1.8.33.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/28/be/0e/28be0e4e-18ad-ae5c-fac6-5cfce6cfa939/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅  Vô hạn tiền \n✅  Vô hạn năng lượng\n✅  No Ads\n✅ bật rồi vào cài đặt bấm ủng hộ",
        "download_url": "https://drive.google.com/file/d/13xSkd4mHSw4yCe57hITxVcHM_QTD-Xvk/view",
        "updated_at": "2025-04-18",
        "size": "178.74 MB"
    },
    {
        "title": "Spin A Spell",
        "version": "1.13.1.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d7/be/ca/d7beca10-21e2-f3db-e164-ce4d206638f9/AppIcon-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": " Tiền xu không giới hạn [ Liên kết với\n✅ Trộm cắp và tấn công ] \n✅ Mở khóa Thú cưng\n✅ Mở khóa Skin thú cưng\n✅ Cung cấp 4000 Năng lượng Quay/Thức ăn cho chó\n✅ Cung cấp 60k Năng lượng Quay/Thức ăn cho chó\n✅ Cung cấp vàng từ phần thưởng.\n✅ Thêm thay vì trừ các items/ vàng\n✅ Nhận thêm sao để lên cấp nhanh hơn.\n✅ Nâng cấp Thẻ Sự Kiện Nhanh",
        "download_url": "https://drive.google.com/file/d/1dZnA_jkka42GCQlewfIHbRRRIm_0pUxS/view",
        "updated_at": "2025-04-18",
        "size": "169.89 MB"
    },
    {
        "title": "Zooba_",
        "version": "5.5.0.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9f/39/fe/9f39fe0c-d8d3-3425-a5e8-31eb9828f1e9/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
        "description": "✅ Hack bản đồ\n✅ Cho phép bắn dưới nước",
        "download_url": "https://drive.google.com/file/d/11n2b4DHxvb9vIFvCZzIPZAXWhXi2woM9",
        "updated_at": "2025-04-18",
        "size": "186.57 MB"
    },
    {
        "title": "NinjaMustDie_",
        "version": "1.0.84.",
        "image": "https://play-lh.googleusercontent.com/lyY1488cIRzogSXKa1KYiE5YWqqxdZ2bDDzWViTEov4sxyrkdrwHeeWgrZg76iT5C8vY=s96-rw",
        "description": "✅ Bất tử \n✅ Nhảy vô hạn ",
        "download_url": "https://drive.google.com/file/d/10Efq6KIDngFSIsjCvfUZORnd81crIY_L",
        "updated_at": "2025-04-18",
        "size": "2281.91 MB"
    },
    {
        "title": "Into the Dead 2",
        "version": "1.77.2.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4c/ff/26/4cff269c-0a3f-47ab-3572-026085e8caec/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Vô hạn tiền tệ\n✅  Không va chạm\n✅  Vô hạn lựu đạn\n✅  Tăng bán kính lựu đạn",
        "download_url": "https://drive.google.com/file/d/1oweDJ10mqqPdrDvpp_hgFO9rUNjhmnU_/view",
        "updated_at": "2025-04-18",
        "size": "2012.35 MB"
    },
    {
        "title": "FC Mobile_",
        "version": "24.0.04.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/02/c4/80/02c480bd-53b5-d2ee-d486-3f1d75a6ee3d/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Thủ môn chơi đá\n✅ Địch ngu",
        "download_url": "https://drive.google.com/file/d/1SNz9AMbIUslV60VgfIsxryhm6M8Uog2l",
        "updated_at": "2025-04-17",
        "size": "116.42 MB"
    },
    {
        "title": "Prison Break Idle_",
        "version": "0.1.2.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/44/ae/6c/44ae6cf8-b83f-80a4-6cba-97d776b6c52e/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn tiền tệ\n✅ Bất tử",
        "download_url": "https://drive.google.com/file/d/1zLk9y-Qelh9lTIoSguDUwCt7gZzrq_II",
        "updated_at": "2025-04-17",
        "size": "134.64 MB"
    },
    {
        "title": "Mighty Party_ Battle Heroes",
        "version": "46.1.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/04/82/4a/04824a16-3035-64d8-a5f8-70c6b6f32921/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Tiền tệ không giới hạn\n✅ Triệu hồi miễn phí",
        "download_url": "https://drive.google.com/file/d/1l5xWfAxsmSyDfcdTD9nqZsgm2Tcz90A6",
        "updated_at": "2025-04-16",
        "size": "182.33 MB"
    },
    {
        "title": "Cafeland",
        "version": "2.45.7.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ea/13/b3/ea13b313-e7a0-3ccf-3cfd-9810d5db2f78/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "description": "✅  Đóng băng tiền tệ",
        "download_url": "https://drive.google.com/file/d/1EqKgCQKkytbuhLQgtj-59_mlYEpBkqrj/view",
        "updated_at": "2025-04-16",
        "size": "178.22 MB"
    },
    {
        "title": "My Angela 2",
        "version": "25.1.2.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/93/e1/1c/93e11c4c-56e6-1fb8-303d-5ab2fa086941/AppIcon-0-0-1x_U007emarketing-0-9-0-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn tiền tệ",
        "download_url": "https://drive.google.com/file/d/1m1dD8RI2fmhpeVFrOOQzHvvzku4zgxnu/view",
        "updated_at": "2025-04-16",
        "size": "189.10 MB"
    },
    {
        "title": "Alien Invasion_",
        "version": "4.12.00.",
        "image": "https://play-lh.googleusercontent.com/d9KrcNPsw8ywciqzQb2tVJ4Ps99WaszvpUuORQ3g98knyHlguNkUFeIROrfxqAUTwn8",
        "description": "✅ Đóng băng Tiền tệ\n✅ Premium",
        "download_url": "https://drive.google.com/file/d/1pPe4Nz1FK-0-eBJuUjYy-iF218_wlRXX",
        "updated_at": "2025-04-16",
        "size": "176.43 MB"
    },
    {
        "title": "Fruit Ninja 2",
        "version": "2.45.0.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/6f/37/b6/6f37b6f2-bc11-dd9d-e138-1a554c028bfa/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/350x350bb.jpg",
        "description": "✅ Cửa hàng miễn phí ( tài nguyên )",
        "download_url": "https://drive.google.com/file/d/1SzdzKUmM-PWRYFylEVu2a5tj0vn98YUl/view",
        "updated_at": "2025-04-16",
        "size": "561.94 MB"
    },
    {
        "title": "Fruit Ninja_",
        "version": "3.80.0.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/6f/37/b6/6f37b6f2-bc11-dd9d-e138-1a554c028bfa/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/350x350bb.jpg",
        "description": "✅ Cửa hàng miễn phí ( tài nguyên )",
        "download_url": "https://drive.google.com/file/d/1lmhiUdEnFHqEyEs_00RmsesFF8IPwY3a",
        "updated_at": "2025-04-15",
        "size": "190.13 MB"
    },
    {
        "title": "Jetpack Joyride",
        "version": "1.99.2",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/28/dc/fd/28dcfd36-2fbf-9eff-5d10-e384d36d4b15/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Điểm cao\n✅ Bất tử\n✅ Free Shopping ( item )\n✅ Vô hạn Coins\n✅ Bật Coin Magnet\n✅ Tăng phạm vi nam châm\n✅ Nhận All Vật phẩm\n✅ Mở khoá All tiện ích",
        "download_url": "https://drive.google.com/file/d/1vG4Z99LySfgMWu1UZj_ec9MWKNmzUQef",
        "updated_at": "2025-04-14",
        "size": "233.65 MB"
    },
    {
        "title": "Combo Koala",
        "version": "1.14.0.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/6d/4c/14/6d4c1463-345f-dec3-7dca-95920ad67205/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Vô hạn tiền tệ\n✅  Bất tử\n✅  One hit",
        "download_url": "https://drive.google.com/file/d/1IyHJT_0ly9HTu8VzfyWq5w31iXEiCRnN/view",
        "updated_at": "2025-04-14",
        "size": "119.67 MB"
    },
    {
        "title": "Sushi Bar Idle",
        "version": "2.8.5.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/18/14/3f/18143fd2-e7ac-ad2f-895e-20ca8b452ac5/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅Vô hạn tiền tệ\n✅ No ads",
        "download_url": "https://drive.google.com/file/d/1U7xvWijwk22_TAYgfiLxCchJVefmDppm/view",
        "updated_at": "2025-04-14",
        "size": "80.67 MB"
    },
    {
        "title": "My Tom 2",
        "version": "25.1.2.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/cd/51/9d/cd519d7a-c677-cf1f-0bd4-46e296e43f7f/AppIcon-0-0-1x_U007emarketing-0-9-0-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn tiền tệ",
        "download_url": "https://drive.google.com/file/d/1pX84WGWk0nr4FCnEzJkRAW70RMcKOu6B/view",
        "updated_at": "2025-04-13",
        "size": "191.65 MB"
    },
    {
        "title": "My Angela 2_",
        "version": "25.1.1.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/93/e1/1c/93e11c4c-56e6-1fb8-303d-5ab2fa086941/AppIcon-0-0-1x_U007emarketing-0-9-0-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn tiền tệ",
        "download_url": "https://drive.google.com/file/d/12bFu8nX12-qAlxbI1jeBWO371KCSVO-v",
        "updated_at": "2025-04-13",
        "size": "203.96 MB"
    },
    {
        "title": "Stickman vs Monster: Idle Game",
        "version": "2.0.03",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/fa/87/10/fa8710c7-aebf-1065-1816-aa0f1447d59a/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Vô hạn tiền tệ\n✅ Free shop ( Only trollstore cài đè lên game gốc )",
        "download_url": "https://drive.google.com/file/d/1hDswLJn-trWnCP7NOPZ-vCbv6rITDWYV/view",
        "updated_at": "2025-04-13",
        "size": "163.35 MB"
    },
    {
        "title": "Lucky Offence",
        "version": "1.2.1.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/8b/78/c2/8b78c29c-8ce1-9344-9cc8-8f374d4bc6cd/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Triệu hồi miễn phí\n✅ Bất tử\n✅ Mở khoá full Hunter Pass\n( Nhận All ❌ Nhận từng item✅)",
        "download_url": "https://drive.google.com/file/d/16P02FpMeWtDql82zwmpnvH_EqicpN6Ow/view",
        "updated_at": "2025-04-12",
        "size": "206.85 MB"
    },
    {
        "title": "Alien Survivor: Survival",
        "version": "1.33.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4e/e2/a5/4ee2a511-b833-0c79-8b30-617f521d26b8/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  No Ads [ Nhận phần thưởng ko cần xem video ]\n✅  Đá quý [ Thành tích chỉ nhận được một phần thưởng ]\n✅  Năng lượng [ Nhận phần xem video ]\n✅ HP [ Chỉ cần trang bị ]\n✅ ATK [ Chỉ cần Trang Bị ]\n✅ DEF [ Chỉ cần trang bị]\n✅ Không hồi chiêu",
        "download_url": "https://drive.google.com/file/d/1iiWQ0ieA2UtF6zGesuOc5d37rpRPi_XC",
        "updated_at": "2025-04-09",
        "size": "167.76 MB"
    },
    {
        "title": "Survivor Kingdoms",
        "version": "3.04",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c5/b9/8f/c5b98fe2-a792-3c10-0aea-e727eb10a6dd/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ HP\n✅ Damage\n✅ Tự động hồi sinh\n✅ Tốc độ di chuyển\n✅ Skill CD chậm\n✅ Skill CD nhanh\n✅ Tốc độ chụp nhanh\n✅ Kích thước kỹ năng lớn\n✅ Ultimate Power\n✅ Khung & Avatar",
        "download_url": "https://drive.google.com/file/d/1KcYj5YFBmrM--TKCjMNgk46Sc_l-Jj7m",
        "updated_at": "2025-04-09",
        "size": "183.09 MB"
    },
    {
        "title": "Gossip Street: Merge & Story",
        "version": "2.4.1.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/41/2e/58/412e58c9-811a-6bec-1987-17779544599e/AppIcon_Alter-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Đá quý\n✅ Tiền xu\n✅ Năng lượng\n✅ Tăng cường\n✅ Đóng băng đá quý\n✅ Đóng băng Tiền xu\n✅ Đóng băng Năng lượng\n✅ Mở khóa Gold Pass LvL\n✅ Nhận Gold Pass LvL Không Giới Hạn\n✅ LvL Free Pass Claim Unlimited",
        "download_url": "https://drive.google.com/file/d/1KjXRiM3fKmBnD6zw3P_VInvQe32MdS8B/view",
        "updated_at": "2025-04-09",
        "size": "158.84 MB"
    },
    {
        "title": "9Cat Saga",
        "version": "0.9.24.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b3/f2/dc/b3f2dcd4-3272-c28a-3944-3636ce0152f6/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅Bất tử",
        "download_url": "https://drive.google.com/file/d/1o5jPExGQHZh__ACxkEAUNwVjTNbBJZDK/view",
        "updated_at": "2025-04-09",
        "size": "244.53 MB"
    },
    {
        "title": "Prison Empire",
        "version": "3.4.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/43/d6/e3/43d6e389-510a-045b-d3ab-35767dc13d5b/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ No ads\n✅ Đóng băng tiền tệ",
        "download_url": "https://drive.google.com/file/d/1yEDZa0RNrxqQds6OiuZ8PxEhV6d2EQ0f/view",
        "updated_at": "2025-04-08",
        "size": "305.81 MB"
    },
    {
        "title": "Case Chase - CSGO Case",
        "version": "1.20.4",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d8/e2/07/d8e20732-48a9-25e4-27f9-b52cf1f9fa24/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Vô hạn Vàng\n✅  Vô hạn hộp\n✅  Free shop",
        "download_url": "https://drive.google.com/file/d/1WAakf8iMlGYHlSN4hQDPMYVpUDAAZn2G",
        "updated_at": "2025-04-05",
        "size": "79.27 MB"
    },
    {
        "title": "Trash Tycoon",
        "version": "3.4.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d4/64/0e/d4640e1b-030f-3c08-1f1a-61c5d1581b18/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "No match found.",
        "download_url": "https://drive.google.com/file/d/11G6_ejUnK3VozegMcs9L7hNv-52kqBsj/view",
        "updated_at": "2025-04-05",
        "size": "194.29 MB"
    },
    {
        "title": "Earth Inc",
        "version": "5.0.0",
        "image": "https://play-lh.googleusercontent.com/Hd3FVg7w214wNa_42EyWFD-u2cjjyfyRXIVsUE6nT_-otayp1RqovJ3k3wLNwjFz9w2T=w480-h960-rw",
        "description": "✅  Vô hạn Vàng\n✅  Vô hạn kim cương\n✅  Free shop",
        "download_url": "https://drive.google.com/file/d/1Op0bzUQOr88hYFx9O6n95a5wOdQPPEYX/view",
        "updated_at": "2025-04-05",
        "size": "81.53 MB"
    },
    {
        "title": "Archer",
        "version": "0.5.13.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f8/36/d7/f836d7f5-4806-9e31-eeae-1325e59d5814/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
        "description": "✅ Nhân đôi Phòng thủ (Nhập bất kỳ số lượng nào và Bật công tắc)\n✅ Nhân đôi Tấn công (Nhập bất kỳ số lượng nào và Bật công tắc)\n✅ Chế độ Thần thánh\n✅ Giết một đòn (Phải sử dụng với Chế độ Thần thánh hoặc sử dụng Nhân đôi Tấn công thay thế)\n✅ Đóng băng Kẻ thù",
        "download_url": "https://drive.google.com/file/d/1uWFEfcJ2VydXBDojueQSApwILiUZJPqQ",
        "updated_at": "2025-04-03",
        "size": "128.35 MB"
    },
    {
        "title": "Space Survivor",
        "version": "1.4.2.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9b/9d/81/9b9d819a-7861-1015-4c20-510e3328e9d0/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
        "description": "✅ Kim cương \n✅ Vàng \n✅ Năng lượng \n✅ Chìa khóa rương  \n✅ Đá Tài Năng \n✅ Vé ADS \n✅ Mã thông báo kỹ năng \n✅ Sách củng cố \n✅ Nâng cấp các thành phần \n✅ Tầm tấn công  \n✅ Buff Hp,Dame\n✅ Chỉ cần trang bị và tháo trang bị",
        "download_url": "https://drive.google.com/file/d/1VUUafNjz7Yzh0cHVvYcorwMK1kVaWLQy/view",
        "updated_at": "2025-04-03",
        "size": "166.71 MB"
    },
    {
        "title": "Hellow Town",
        "version": "3.7.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/6e/8b/47/6e8b471c-fb14-5fc3-a5b5-8d5ae13e1b04/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn kim cương\n✅ Mở rộng kho\n✅ Vô hạn vàng\n✅ Bán vật phẩm\n✅ Đóng băng năng lượng",
        "download_url": "https://drive.google.com/file/d/1NvEfO4EXzFEGLhxci1gpk8Tdas2JfA3Y/view",
        "updated_at": "2025-04-03",
        "size": "124.54 MB"
    },
    {
        "title": "Clash of Clans",
        "version": "17.126.6.",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqvHH_jSX2TECJr1t-F06lL_-8uICDkqkjXQ&s",
        "description": "✅Full Tài Nguyên \n✅ Sever riêng  ⭕ Vô mục chat hội : /help để biết những lệnh hack ",
        "download_url": "https://drive.google.com/file/d/1Oex7dapc2kQuaVevumlv0B76u5N7Y6XP/view",
        "updated_at": "2025-04-02",
        "size": "315.22 MB"
    },
    {
        "title": "Merge Manor : Sunny House",
        "version": "1.3.31",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b1/e9/91/b1e9919d-9079-1af8-67ff-0eab2da6f85f/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅Vô hạn tiền tệ",
        "download_url": "https://drive.google.com/file/d/1UrlmrpdY7T4cNHZTBLnyP8BoLRjRAKso",
        "updated_at": "2025-04-02",
        "size": "405.10 MB"
    },
    {
        "title": "Kingdom Towers",
        "version": "0.2.11",
        "image": "data:image/jpeg;base64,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",
        "description": "✅ Vô hạn tài nguyên\n✅ Bất tử",
        "download_url": "https://drive.google.com/file/d/1nz-Y8isITOh__XnsPZw8c0MNW_pyPkj9/view",
        "updated_at": "2025-04-02",
        "size": "102.20 MB"
    },
    {
        "title": "Tower And Swords",
        "version": "2.2320",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3d/fa/e3/3dfae322-2f26-091d-3737-3f8753bca740/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Free Shop\n✅ Kim cương\n✅ Nhận nhiệm vụ\n✅ Vàng\n✅ Nhận nhiệm vụ\n✅ Bất tử\n✅ One hit",
        "download_url": "https://drive.google.com/file/d/1mHw8N0XfWT6PY7uo04pGHJQFDNv7to2P/view",
        "updated_at": "2025-04-02",
        "size": "130.72 MB"
    },
    {
        "title": "Kitty Keep",
        "version": "1.19.8.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f3/a6/dd/f3a6ddeb-5d5d-57fb-1d3a-90e64245059b/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "description": "✅ Bất tử \n✅ Mana Không giảm",
        "download_url": "https://drive.google.com/file/d/1TtwxfazyCQSKj2kfILx2qWiAAUs_aGrS/view",
        "updated_at": "2025-04-02",
        "size": "148.18 MB"
    },
    {
        "title": "Shadow Hunter: Premium",
        "version": "11.121.3",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c8/cb/ca/c8cbcac7-3664-c9d8-184d-180b40b6815f/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Tăng cấp thiết bị miễn phí\n✅ Cửa hàng thương mại miễn phí\n✅ Cửa hàng thần bí miễn phí\n✅ Cửa hàng mảnh vỡ miễn phí\n✅ Cửa hàng video miễn phí\n✅ Không tốn bụi đánh thức\n✅ Không yêu cầu thăng cấp\n✅ Không yêu cầu tiến hóa\n✅ 1 items = 100 items\n✅ Lưu Ý: Không mua những thứ có giá kim cương , nếu không bạn sẽ được ngủ với giun.Để tránh trường hợp đó thì thỉnh thoảng hãy lưu dữ liệu lại để quay lại nếu có chuyện gì xảy ra.",
        "download_url": "https://drive.google.com/file/d/1S4Q8KyCZacZXh7aZPVvcCoYK6-0BlCav",
        "updated_at": "2025-03-31",
        "size": "1008.15 MB"
    },
    {
        "title": "Shadow Hunter",
        "version": "10.121.3",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a4/a4/1b/a4a41bb2-2083-174f-6d2d-5e21f4018267/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Tăng cấp thiết bị miễn phí\n✅ Cửa hàng thương mại miễn phí\n✅ Cửa hàng thần bí miễn phí\n✅ Cửa hàng mảnh vỡ miễn phí\n✅ Cửa hàng video miễn phí\n✅ Không tốn bụi đánh thức\n✅ Không yêu cầu thăng cấp\n✅ Không yêu cầu tiến hóa\n✅ 1 items = 100 items\n✅ Lưu Ý: Không mua những thứ có giá kim cương , nếu không bạn sẽ được ngủ với giun.Để tránh trường hợp đó thì thỉnh thoảng hãy lưu dữ liệu lại để quay lại nếu có chuyện gì xảy ra.",
        "download_url": "https://drive.google.com/file/d/1Gfp2HaMQ1p5JKx3DrWXM6nmHcW1RzNLZ/view",
        "updated_at": "2025-03-31",
        "size": "1009.23 MB"
    },
    {
        "title": "Kittys Kitchen",
        "version": "1.0.9",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/81/3f/e4/813fe418-b2da-0004-d502-3f51c13c4a40/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "✅ Tiền tệ không giới hạn - vào cài đặt và nhấn nút Thông báo.\n✅ Mở khóa tất cả - vào cài đặt và nhấn nút chế độ đêm\n✅ Đóng băng kim cương",
        "download_url": "https://drive.google.com/file/d/12BBE-TA039K2GtWNqVmTjWRinFN_Xrtz",
        "updated_at": "2025-03-31",
        "size": "165.04 MB"
    },
    {
        "title": "Soul Weapon Idle",
        "version": "1.3.0.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9a/75/3c/9a753cde-a80f-6c8c-6dfb-b01ab581cd19/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "description": "✅ Damage Multiplier\n✅ Never Die\n✅ No Skills Cooldown",
        "download_url": "https://drive.google.com/file/d/1LQ7r1B0lDpeIsu-gqFhC801wWY4jaHgW/view",
        "updated_at": "2025-03-31",
        "size": "83.33 MB"
    },
    {
        "title": "Arm Wrestling",
        "version": "1.4.7",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3e/0a/1a/3e0a1ad0-20ad-31e7-7a55-ba323917323e/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Free shop\n✅ Skip ads",
        "download_url": "https://drive.google.com/file/d/15LSzvguXwkMVHteHYJ4p1P5oBL85kmts",
        "updated_at": "2025-03-30",
        "size": "85.17 MB"
    },
    {
        "title": "Dream League Soccer 2025",
        "version": "12.120",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/2f/ad/c7/2fadc717-d5d0-e8c4-52d1-cbf3f8c1bdf1/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/350x350bb.jpg",
        "description": "✅AI ngu\n✅Không lỗi\n✅Không việt vị\n✅Vô hạn thể lực\n✅Không penalty\n✅Ném biên hết hiệp\n✅Vô hạn thay người\n✅Không chấn thương\n✅Mờ khoá Custom Kit\n✅Mở khoá Custom logo\n✅Dừng thời gian",
        "download_url": "https://drive.google.com/file/d/1NyKV04yWB3glvxV3ekAsMsipAPKcgJNH",
        "updated_at": "2025-03-30",
        "size": "189.14 MB",
        "fake_downloads": 992571
    },
    {
        "title": "Tower Breaker",
        "version": "1.51.6",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ae/a6/9a/aea69ab9-c434-ed5a-f07e-312beecc6c73/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Free Shop\n✅ Vô hạn Golden Skulls\n✅ Vô hạn Skulls\n✅ Vô hạn Souls\n✅ Vô hạn key",
        "download_url": "https://drive.google.com/file/d/1LZkKewtW9yJbc-cs9OVcweOKDIlWWoeS/view",
        "updated_at": "2025-03-30",
        "size": "61.32 MB"
    },
    {
        "title": "Zombastic",
        "version": "1.3.0.",
        "image": "https://play-lh.googleusercontent.com/S2elLEZk8g7rnSCrEerIaa4ffTua-Q0XX7yjgnPBI7UmttV7K7-NaahMpBx8JOT4wqg=w480-h960-rw",
        "description": "✅  Vô hạn tài nguyên ( tắt khi vô trận ) ",
        "download_url": "https://drive.google.com/file/d/1whxcUP_Jcdg02TL6HDlotVZV8bW5tgyY/view",
        "updated_at": "2025-03-30",
        "size": "132.16 MB"
    },
    {
        "title": "Turret Defense King_",
        "version": "1.2.11.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c9/1b/47/c91b473c-6f87-db95-ec28-11a2411b521b/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ No Ads\n✅ Tăng phạm vi bắn\n✅ Tăng tốc bắn\n✅ Thắng nhanh ( chỉ có 1 địch )\n✅ Vô hạn coin trong trận ( tắt khi nâng cấp )\n✅ Vô hạn vàng ( hồi sinh để nhận )",
        "download_url": "https://drive.google.com/file/d/1qVH1KKJpTPeCUfj_yhEzqmTAiiKsI4xi",
        "updated_at": "2025-03-30",
        "size": "83.70 MB"
    },
    {
        "title": "Dragon Village Survival",
        "version": "1.119",
        "image": "https://play-lh.googleusercontent.com/UpRVxnlwGJWzIJogNqahEXrfu5e5MYnEdhxvqFEQUVLpremx0Oh9CPfKl4tGqZU34nA",
        "description": "✅ No ads\n✅ Bất tử\n✅ One hit\n✅ Năng lượng\n✅ Tăng phạm vi bắn ( kèm nam châm )\n✅ Tăng tốc độ di chuyển\n✅ Quái vô hạn",
        "download_url": "https://drive.google.com/file/d/14Tda-3j2c9_Ghnf326gZVRheE96x5T-n",
        "updated_at": "2025-03-30",
        "size": "134.96 MB"
    },
    {
        "title": "Everybody RPG",
        "version": "5.87",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRusF2I24fyKdQmjXzu-SBmx_kD7iYDowJShw&s",
        "description": "✅ Vô hạn tiền tệ\n✅ Tăng damage\n✅ Tăng tầm đánh\n✅ Tốc đánh\n✅ Không hồi chiêu\n✅ Đóng băng địch\n✅ Kiểm soát bản thân hạn chế vì game có ban acc",
        "download_url": "https://drive.google.com/file/d/15BRzXuQjD75mZFlSVoG-WkxjfbvAsJB-",
        "updated_at": "2025-03-29",
        "size": "110.20 MB"
    },
    {
        "title": "Chillybash: Gang Battle Party",
        "version": "2.0.12",
        "image": "https://play-lh.googleusercontent.com/kPEhptEOg9p2oTQTr0dsB9lkyH3AA8hfBrERqiMvT1f6pjY7Q8riYA1ayV7Q2D6vFA",
        "description": "✅ Vô hạn tiền tệ\n✅ Bất tử\n✅ One hit\n✅ No ads",
        "download_url": "https://drive.google.com/file/d/1vrKmRam95sG9nBeQUjEO4Sh8aUrd5iKx/view",
        "updated_at": "2025-03-29",
        "size": "135.17 MB"
    },
    {
        "title": "Touchgrind BMX 3",
        "version": "2.0.4",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c2/0c/fc/c20cfcab-daf8-0ae4-2ba0-51ee17478bca/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn điểm\n✅ Vô hạn đồ sưu tập",
        "download_url": "https://drive.google.com/file/d/1C4JPlGsnAgiGg45kxtM2ZpDtBtVkrjui",
        "updated_at": "2025-03-28",
        "size": "315.12 MB"
    },
    {
        "title": "Dead God Land",
        "version": "0.0.169.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/bb/6b/15/bb6b15a3-02d6-1c14-36ee-6c400a74a593/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "description": "✅ Never Die\n✅ Unlimited Durability\n✅ Unlimited Items From Mail\n✅ Freeze Skill Points\n✅ Premium",
        "download_url": "https://drive.google.com/file/d/1F4i3qJ2QszUJXm_RZpsKy4xGE_S9i8oF/view",
        "updated_at": "2025-03-28",
        "size": "833.53 MB"
    },
    {
        "title": "CarX Drift Racing 2",
        "version": "1.37.1.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/75/b5/c8/75b5c89d-4929-9098-e335-3f3bdd978fb0/AppIcon-1x_U007emarketing-0-7-0-85-220-0.png/100x100bb.jpg",
        "description": "✅ Free Store (Buy everything for FREE). This is not Free iAP",
        "download_url": "https://drive.google.com/file/d/1RHF19TNyZCntqIVAU7WtI9qiLNSODrbU/view",
        "updated_at": "2025-03-28",
        "size": "2365.76 MB"
    },
    {
        "title": "Nickelodeon Card Clash",
        "version": "1.5.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1d/59/fc/1d59fcc9-661b-4e2e-12b0-6ff24abba4d4/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/350x350bb.jpg",
        "description": "✅ Tiền tệ vô hạn\n✅ Đá quý vô hạn",
        "download_url": "https://drive.google.com/file/d/1EXmihHQIWncYe-47c45uBRSxqArJkT05/view",
        "updated_at": "2025-03-26",
        "size": "227.34 MB"
    },
    {
        "title": "Space Galaxy",
        "version": "1.6",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/65/3d/19/653d19cc-6ac5-5465-5f01-902b93b2d2eb/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "description": "✅ Vô hạn năng lượng\n✅ Vô hạn đá quý\n✅ Vô hạn huy chương\n✅ Vô hạn tiền xu",
        "download_url": "https://drive.google.com/file/d/1jc4O5YShxo_jtTRwqFIyNQgshWqbB-WO/view",
        "updated_at": "2025-03-26",
        "size": "190.70 MB"
    },
    {
        "title": "Shadow Fight 3",
        "version": "1.40.5.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/8a/18/5f/8a185fb9-9708-33b0-2701-4bc176de43d1/AppIcon-1x_U007emarketing-0-7-0-85-220-0.png/100x100bb.jpg",
        "description": "✅ Tăng Dame \n✅ Luôn ở chế độ đặc biệt \n✅ Đóng băng địch\n✅ Dừng thời gian",
        "download_url": "https://drive.google.com/file/d/1DYSoS3zrS6IhzCrjxLgiDfKzee-2NaI6/view",
        "updated_at": "2025-03-26",
        "size": "169.53 MB",
        "fake_downloads": 984571
    },
    {
        "title": "Fifa 16 ",
        "image": "https://img.utdstc.com/icon/c6b/3d5/c6b3d5a446a06198b7f1979c68e46dcfe1ab828275bb659bdcadaa132fc7cda9:200",
        "description": "✅ Đá offline ",
        "download_url": "https://drive.google.com/file/d/1KAOzpK5n38BCZKSnNQ5sdRrv4CFggkUJ/view?usp=drive_link",
        "version": "3.3",
        "updated_at": "2025-03-26",
        "size": "1.3 GB"
    },
    {
        "title": "FIFA 16 MOD FIFA 23",
        "image": "https://cdn.tgdd.vn/Files/2022/07/19/1448950/fifa-23-1_1280x1600-800-resize.jpg",
        "description": "✅Đã thêm Menu Set Forms/Squad Home & Away\n✅ Thêm thời gian bù giờ và hình phạt\n✅ Game Mượt Mà 30FPS +\n✅ Radar 3D\n✅ Đã thêm các màu khác nhau vào Radar\n✅chế độ ngoại tuyến, trận đấu nhanh Mod\n✅bố cục FIFA 23\n✅Chất lượng trò chơi 4K\n✅Đã loại bỏ độ trễ\n✅Sửa lỗi\n✅Fifa 16 làm lại",
        "download_url": "https://drive.google.com/file/d/1QjOzYlbPvDQQwxj-vLD6EoPejru2FKUh/view?usp=drive_link",
        "version": "3.3",
        "updated_at": "2025-03-26",
        "size": "4 GB"
    },
    {
        "title": "Hexapolis",
        "version": "2.03.01",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/07/32/5a/07325aa7-f811-51f0-faa3-4a214f85fd93/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅Bất tử, One hit, Thủ [ Upgrade Trop ]\n✅Tăng phạm vi đánh\n✅ Vô hạn tiền tệ\n✅ Dân số tối đa\n✅ Không có bản đồ Fogg\n✅ Phần thưởng XP [ Win Battle ]\n✅ LVL [ Win Battle ]",
        "download_url": "https://drive.google.com/file/d/1JVZExEjQ2n5RLW_ibwXwzjK4Y4G3OAuP/view",
        "updated_at": "2025-03-25",
        "size": "124.13 MB"
    },
    {
        "title": "Hero Hunters",
        "version": "9.2.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/08/1f/10/081f10d0-20ff-fd08-6ff8-bd33b878f878/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "description": "✅ Hệ số sát thương\n✅ Hệ số phòng thủ\n✅ Kẻ địch không tấn công\n✅ Kẻ địch không di chuyển",
        "download_url": "https://drive.google.com/file/d/115jpI5S4jMlnemKYAmuy9cv7NwBWvsoE/view",
        "updated_at": "2025-03-25",
        "size": "145.69 MB"
    },
    {
        "title": "Grunt Rush",
        "version": "0.19.9",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/fe/7e/3c/fe7e3ceb-8771-7c83-b160-fc673c588720/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Vô hạn Vàng,Kim cương\n✅  Mở khoá All đơn vị\n✅  Mở khoá Battle Pass\n✅  Units không giới hạn\n✅  No ads",
        "download_url": "https://drive.google.com/file/d/13ZMV57k5D_d9GcYuxGPFjJav3C1iU7yW/view",
        "updated_at": "2025-03-24",
        "size": "348.80 MB"
    },
    {
        "title": "Hero Factory",
        "version": "3.1.37",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/34/ed/9d/34ed9daa-5a2d-87da-b1c6-d80d67c41eae/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/350x350bb.jpg",
        "description": "✅ Lấy số lượng hộp điên rồ\n✅ Đóng băng vé đột kích\n✅ Thiết bị hàng ngày có giá 1\n✅ Thỏa thuận hàng ngày chi phí 1\n✅ Cửa hàng đào tạo chi phí 1\n✅ Luôn luôn là quân Turbo\n✅ Luôn có giai đoạn trùm\n✅ Luôn có giai đoạn trùm thế giới\n✅ Hoàn thành nhiệm vụ\n✅ Mở khóa tất cả kỹ năng\n✅ Crystal SuperMerge\n✅ No ads",
        "download_url": "https://drive.google.com/file/d/1RwW68T9WPuXq34cIof_Cw75ypZQ0amq6/view",
        "updated_at": "2025-03-24",
        "size": "83.02 MB"
    },
    {
        "title": "Gas Station Simulator Tycoon",
        "version": "2.2.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/50/33/13/503313af-c5c0-a534-bf94-5cbdd990ed98/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/512x512bb.jpg",
        "description": "✅ Đóng băng tiền tệ\n✅ Nhận tiền nhiều hơn\n✅ No ads",
        "download_url": "https://drive.google.com/file/d/1NGJ1d1juEOEcQXUonihMHuKmfdKyiuu3",
        "updated_at": "2025-03-23",
        "size": "147.77 MB"
    },
    {
        "title": "Matchcreek Motors",
        "version": "5.1.15231",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9a/92/e6/9a92e6ed-5f16-0b9e-2efd-6494f25fd2e7/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Vô hạn tiền tệ\n✅ Đóng băng mạng\n✅ Đóng băng Booster\n✅ Đóng băng lượt di chuyển\n✅ Đóng băng pre-game boosters",
        "download_url": "https://drive.google.com/file/d/1Y7i23HKR2AH4-OXkByTnurqZKL4ibPEr",
        "updated_at": "2025-03-23",
        "size": "656.59 MB"
    },
    {
        "title": "Hero Making Tycoon Idle",
        "version": "2.3.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b7/ef/70/b7ef700c-3b9f-d5ad-fed1-03d17b1f72dd/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Đóng băng tiền tệ\n✅ Đóng băng phân mảnh kỹ năng\n✅ [Beta] vũ khí đóng băng\n✅ Nghiên cứu tức thì\n✅ Mở khóa da anh hùng\n✅ $ Pet không biến mất sau khi tổng hợp\n✅ Nâng cấp quản lý miễn phí\n✅ Luôn có thể vào cấp độ ông chủ\n✅ Không có quảng cáo + tiền thưởng\n✅ Tự động phước lành",
        "download_url": "https://drive.google.com/file/d/15-Qk64FywXUn3Il_xSEO3pDZ0uiurOH9",
        "updated_at": "2025-03-23",
        "size": "284.64 MB"
    },
    {
        "title": "AdventureQuest",
        "version": "1.140.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/00/fd/d4/00fdd41d-2190-c5b4-e541-5c2c3dfe28a8/AppIcon-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅Tăng speed\n✅ Nhảy liên tục",
        "download_url": "https://drive.google.com/file/d/1u-xnaTfjUWHVnfPyYDw1SKHGvIjx1uTL",
        "updated_at": "2025-03-23",
        "size": "95.28 MB"
    },
    {
        "title": "TurretDefenseKing",
        "version": "1.2.10.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c9/1b/47/c91b473c-6f87-db95-ec28-11a2411b521b/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ No Ads\n✅ Tăng phạm vi bắn\n✅ Tăng tốc bắn\n✅ Thắng nhanh ( chỉ có 1 địch )\n✅ Vô hạn coin trong trận ( tắt khi nâng cấp )\n✅ Vô hạn vàng ( hồi sinh để nhận )",
        "download_url": "https://drive.google.com/file/d/1LjMrIDZNbIkEXGidO24M-2QrBniMfNCB/view",
        "updated_at": "2025-03-23",
        "size": "83.71 MB"
    },
    {
        "title": "Fishin Friends",
        "version": "1.40.2",
        "image": "https://play-lh.googleusercontent.com/MPCBLkCvr2Bmv0S8vmy47yfHtSzw7cBBs0uLltPR0KbMccKcZ9OUGGG-B83959j5RmM=w240-h480-rw",
        "description": "✅ Đóng băng tài nguyên\n✅ Free shop",
        "download_url": "https://drive.google.com/file/d/1rqXHjOlo3Wy53hqAdggZ25krELhyOZlz",
        "updated_at": "2025-03-23",
        "size": "98.86 MB"
    },
    {
        "title": "Pocket Merge: Last Survivor",
        "version": "1.0.9",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/17/3c/3b/173c3b24-3e0b-436f-648d-c301ea84250a/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ No ads\n✅ Vô hạn kim cương\n✅ Vô hạn vàng\n✅ Vô han năng lượng\n✅ One hit\n✅ Bất tử\n✅ Tăng phạm vi đánh\n✅ Vô hạn bạc.",
        "download_url": "https://drive.google.com/file/d/1y8--CZ-9KGUJ2Z0MEOVvUBz3icxP8B6k/view",
        "updated_at": "2025-03-22",
        "size": "122.89 MB"
    },
    {
        "title": "Idle Monkey: Bagpack War",
        "version": "1.0.8",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/56/3a/50/563a50e3-4fe5-55b2-6641-2094f44194cf/AppIcon-1x_U007emarketing-0-4-85-220-0.png/350x350bb.jpg",
        "description": "✅ No ads\n✅ Vô hạn Tiền xu\n✅ Bất tử",
        "download_url": "https://drive.google.com/file/d/1GcM2KZELeurb8uZJD57bASn4ZCphu1VL/view",
        "updated_at": "2025-03-22",
        "size": "59.34 MB"
    },
    {
        "title": "Timeline Up",
        "version": "1.7.5",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/98/12/f7/9812f7cc-5758-25d9-2d03-9fd892f3d36a/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ No ads\n✅ Đóng băng tài nguyên ( tắt  khi  vào màn chơi )\n✅ Free Shop",
        "download_url": "https://drive.google.com/file/d/1JLwmNKgbhYBY97sOivGv50gtIRH66B7t",
        "updated_at": "2025-03-22",
        "size": "114.54 MB"
    },
    {
        "title": "Idle Weapon Shop",
        "version": "1.0.13",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/38/ce/f8/38cef86d-3cfb-d407-3be4-b6a84d545d4f/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Luôn có thể mua đồ\n✅ Luôn có thể vượt vượt cấp độ\n✅ No ads",
        "download_url": "https://drive.google.com/file/d/1Q7TwZ0vzpOXdeFjBEH0_J-pohI5bibDp/view",
        "updated_at": "2025-03-22",
        "size": "150.81 MB"
    },
    {
        "title": "pullpullpullheroes",
        "version": "1.5.0.",
        "image": "",
        "description": "No match found.",
        "download_url": "https://drive.google.com/file/d/12djFs6LNhJy6cOqXvYWBkVNxB6eol3L2/view",
        "updated_at": "2025-03-22",
        "size": "239.74 MB"
    },
    {
        "title": "Grim Soul",
        "version": "7.1.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d5/b4/d0/d5b4d044-2e06-64bf-3887-502a01594ce9/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅Vật phẩm lưu trữ không giới hạn\n✅Năng lượng không giới hạn / Nạp lại năng lượng tức thời\n✅Tiêu thụ 1 năng lượng\n✅ One hit\n✅Tăng phạm vi tấn công\n✅Tốc độ tấn công cao\n✅Chế tạo miễn phí\n✅ Không yêu cầu cấp độ chế tạo\n✅ Xây dựng miễn phí\n✅ Vật phẩm trùng lặp khi tách\n✅ Vật phẩm không giảm\n✅ Độ bền vật phẩm không giới hạn\n✅ Khôi phục chiến lợi phẩm khi chết\n✅ Mở khóa tất cả hình xăm\n✅ Có thể mở chế độ Anh hùng\n✅ Mở chế độ Bình thường\n✅ Thalers & Điểm chế tạo không giới hạn\n✅ Mở khóa tất cả rương",
        "download_url": "https://drive.google.com/file/d/1rU8fqP8q93R09PSpz23kEPbontub0P95/view",
        "updated_at": "2025-03-21",
        "size": "303.18 MB"
    },
    {
        "title": "Idle Ayakashi Girls",
        "version": "2.222.7",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/7c/a9/d7/7ca9d797-4d3f-a2e9-e597-c3f05d13bea8/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn vàng\n✅ Vô hạn kim cương\n✅ iGG ( giữ để bật auto click cho đỡ mỏi tay )",
        "download_url": "https://drive.google.com/file/d/1fx4wUh_Ht_VY-gNQxKbk6kXzFIpKc8DT/view",
        "updated_at": "2025-03-21",
        "size": "174.37 MB"
    },
    {
        "title": "Asphalt",
        "version": "24.4.0.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ce/18/0d/ce180d99-b26c-f825-ba96-bab826e31c48/AppIcon-0-0-1x_U007emarketing-0-7-0-0-85-220.png/100x100bb.jpg",
        "description": "✅  Nitro vô hạn\n✅  Mở khoá all xe\n✅  Không giới hạn tốc độ\n✅  Không va chạm\n✅  Nhiệm vụ không yêu cầu rank\n✅  Mở khoá Season tag\n✅  High Stars Mastery",
        "download_url": "https://drive.google.com/file/d/1WjVQUWXOx55avOreGrgYuyTQw96vRBL9/view",
        "updated_at": "2025-03-21",
        "size": "3163.07 MB"
    },
    {
        "title": "Medieval Merge ",
        "version": "1.83.3",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/75/25/6c/75256c68-eb2d-04ed-79bd-8e5a655b06f2/AppIcon-1x_U007emarketing-0-7-0-85-220-0.png/100x100bb.jpg",
        "description": "✅ SR Debugger → Open Game Settings → Tap on Privacy Policy \n✅ Freeze Currencies",
        "download_url": "https://drive.google.com/file/d/1qIjn10gzIxkeSnxGYZY41x50rSGjFv8c/view",
        "updated_at": "2025-03-20",
        "size": "212.39 MB"
    },
    {
        "title": "Go Go Werewolf",
        "version": "0.1.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/39/e3/13/39e31372-c5b7-f7bd-2338-4aa37aca77fd/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅Bất tử\n✅Nâng Cấp Free",
        "download_url": "https://drive.google.com/file/d/19Trk_tC3syZ6icST0Duo-vut2vaBkYRK/view",
        "updated_at": "2025-03-20",
        "size": "46.29 MB"
    },
    {
        "title": "Meow  Meow Warriors",
        "version": "0.18.263",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/45/12/8b/45128bb7-050c-e716-7202-ce66a0d0b945/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn tài nguyên",
        "download_url": "https://drive.google.com/file/d/1D6goCQ5EFFUubr4KluS0BGfgZCJ86WCe/view",
        "updated_at": "2025-03-20",
        "size": "166.45 MB"
    },
    {
        "title": "Coin Master",
        "version": "3.5.2010",
        "image": "https://cdn.glitch.global/42d73e40-9053-4e90-9796-3ec4180f60c5/0e7be864-bc62-488f-86fb-2207eea6a6e3.image.png?v=1682064545540%27",
        "description": "✅ iGG\n✅ speed X100 ( giữ để bật tăng speed game tạo clone )\t",
        "download_url": "https://drive.google.com/file/d/1LowiGKwV3dLzNqA2dDklOiYC8Ueh9PIQ/view",
        "updated_at": "2025-03-20",
        "size": "91.05 MB"
    },
    {
        "title": "Nonstop Castle",
        "version": "1.0.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/6e/5c/99/6e5c99c2-1546-dd6b-267e-7e007b582abd/AppIcon-0-0-1x_U007emarketing-0-5-0-85-220.png/350x350bb.jpg",
        "description": "✅ Bất tử\n✅ Nâng cấp nhân vật Free",
        "download_url": "https://drive.google.com/file/d/1_yERvE7TqDMaHdX-9OuKx87Hr_s8VVHh/view",
        "updated_at": "2025-03-19",
        "size": "49.12 MB"
    },
    {
        "title": "Paper War",
        "version": "25",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/5e/01/42/5e014237-2c88-ae75-e2a7-027f09c0794e/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Tự động xóa giai đoạn\n✅ Tự động xóa Boss/Gold Rush\n✅ Tự động xóa/Chiến thắng Raid/PvP\n✅ Nhiệm vụ tự động xóa\n✅ Kim cương vô hạn\n✅ Vàng đóng băng\n✅ Thịt Vô Hạn\n✅ Vé vô hạn\n✅ Vẽ nhân vật cấp độ 20\n✅ Vẽ kỹ năng cấp độ 20\n✅ Chìa khóa chạy 999 Boss\n✅ Chìa khóa Cơn sốt vàng 999\n✅ Triệu hồi quảng cáo vô hạn (x10 lần vô hạn)\n✅ Nhân vật không bị phá hủy khi được nâng cấp\n✅ Mở khoá Thẻ hàng tháng đã mua\n✅ Mở khoá Thẻ cung cấp vĩnh viễn\n✅ Mở khoá Thẻ sự kiện\n✅ Mở khoá Thẻ Uy Tín\n✅ Mở khoá thẻ không quảng cáo",
        "download_url": "https://drive.google.com/file/d/1K_3t4JIOaoiI37vG5nMWfwfUvZIf1V06/view",
        "updated_at": "2025-03-19",
        "size": "63.68 MB"
    },
    {
        "title": "Rent Please! Landlord Sim",
        "version": "1.60.2",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/6a/74/c0/6a74c0a3-e459-3fb9-482f-50f733636c98/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "🔘  No Ads\n🔘  Vô hạn tiền tệ \n",
        "download_url": "https://drive.google.com/file/d/14LYjiLyIcRk7ck8xsk4LFL_BaYwLLvJs/view",
        "updated_at": "2025-03-19",
        "size": "427.37 MB"
    },
    {
        "title": "Apocalypse Worm: Zombie Strike",
        "version": "0.1.3",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/51/cc/cc/51ccccb5-db4d-b8fd-0ce1-09872c18fe42/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Vô hạn tài nguyên\n✅ Bất tử",
        "download_url": "https://drive.google.com/file/d/1k2GwchATU-a9kEyJT3Te4hPNm8SI-MEz/view",
        "updated_at": "2025-03-18",
        "size": "44.59 MB"
    },
    {
        "title": "SAS 4",
        "version": "2.2.2",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d4/b0/fa/d4b0faeb-9f3e-30eb-3b9e-2b515820e285/AppIcon-0-0-1x_U007emarketing-0-10-0-85-220.png/350x350bb.jpg",
        "description": "✅ Bất tử",
        "download_url": "https://drive.google.com/file/d/1ew8K0_89mM99s6br7G5sAPmiytz_opLj/view",
        "updated_at": "2025-03-18",
        "size": "115.69 MB"
    },
    {
        "title": "Music Wars Rockstar",
        "version": "1.2.5",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/06/8e/ef/068eef91-32da-1880-16a8-0b5e349055ec/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn tiền tệ - mua là tăng\n✅ Vô hạn creativity\n✅ Vô hạn health\n✅ Vô hạn happiness",
        "download_url": "https://drive.google.com/file/d/19vvZzyB-GerPkuJZF4R0BwZm9lLOyA5d/view",
        "updated_at": "2025-03-17",
        "size": "208.06 MB"
    },
    {
        "title": "DreamLeague 2019",
        "version": "888.",
        "image": "https://cdn6.aptoide.com/imgs/9/2/c/92cd777c8e134e6472f35ee9b98770ad_icon.png",
        "description": "✅  Vô hạn tiền tệ\n✅ Fix Văng: Cài đặt - icloud - icloud driver - tắt",
        "download_url": "https://drive.google.com/file/d/1Q3eTHKpw_PgUrBFzTW8qpFlRgJkG6Kds",
        "updated_at": "2025-03-17",
        "size": "353.50 MB",
        "fake_downloads": 997571
    },
    {
        "title": "ZombTube",
        "version": "0.1.351",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/20/0a/88/200a8835-5fd8-23db-855e-fedd2ca1af15/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Vô hạn coin đỏ\n✅ Vô gạn vàng\n✅ One hit\n✅ Tăng tầm bắn\n✅ Tăng độ chính xác",
        "download_url": "https://drive.google.com/file/d/1rkzjZ3mMwzf61PAWjVH1LKOMfNCouCp_/view",
        "updated_at": "2025-03-16",
        "size": "175.23 MB"
    },
    {
        "title": "Hill Dash 2",
        "version": "18.40.13866",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5c/45/23/5c452332-0619-824e-55b2-e394a05623f8/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Mở khoá All xe\n✅ Nâng cấp Free\n✅ Mở khía giai đoạn",
        "download_url": "https://drive.google.com/file/d/1BxKrK8YD7M0qY0m8eqBybpOy9x5-fsJw/view",
        "updated_at": "2025-03-16",
        "size": "116.73 MB"
    },
    {
        "title": "Chaos Road",
        "version": "5.13.4",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e2/0f/a8/e20fa8c6-6323-3ff1-f7ec-c303e4f2213b/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn vàng\n✅ Vô hạn kim cương\n✅ Mở khoá Vip",
        "download_url": "https://drive.google.com/file/d/1kD45j59YUMe2MWgrej4BHVkpWVzPCEzd/view",
        "updated_at": "2025-03-16",
        "size": "91.46 MB"
    },
    {
        "title": "Gangstar Vegas",
        "version": "8.1.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b8/cc/59/b8cc596c-e5d9-883b-c637-fd728acbde1e/AppIcon-1x_U007emarketing-0-10-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Vô hạn tiền tệ\n✅ Vô hạn đạn\n✅ Không cảnh sát",
        "download_url": "https://drive.google.com/file/d/13Btg5huk9QdiryNNt_OeioscuXMy8Gpk",
        "updated_at": "2025-03-16",
        "size": "2348.44 MB"
    },
    {
        "title": "Hungry Hearts Restaurant",
        "version": "1.0.10",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8b/d0/9a/8bd09a8d-19ac-6c04-c073-fa0c4ebd4d09/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Vô hạn tiền tệ\n✅  Vô hann hearts",
        "download_url": "https://drive.google.com/file/d/1-Gy7Ge3sjS7vjV3i6ICs8OcmndDSPjh4/view",
        "updated_at": "2025-03-15",
        "size": "158.61 MB"
    },
    {
        "title": "PackMon Idle:Trainer Simulator",
        "version": "1.1.6",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/28/ec/d3/28ecd371-a9c2-6781-32b6-fba32875025e/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/350x350bb.jpg",
        "description": "✅  Tài nguyên vô hạn",
        "download_url": "https://drive.google.com/file/d/1FrnREQXqd0hvIhxy2kW8r1J3MK48I0fi/view",
        "updated_at": "2025-03-15",
        "size": "130.34 MB"
    },
    {
        "title": "Space Marine Defense",
        "version": "2.0.20",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/29/d8/d2/29d8d2c3-f329-ee04-0039-6ec37789ae2f/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Vô hạn pha lê\n✅ Vô hạn năng lượng\n✅ Tăng chỉ số HP,Dame,.. Max",
        "download_url": "https://drive.google.com/file/d/1TuENDVy2JI7Kn-kxC3sgtEOKOTA_flvT/view",
        "updated_at": "2025-03-14",
        "size": "122.69 MB"
    },
    {
        "title": "Cafeland_",
        "version": "2.43.6.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ea/13/b3/ea13b313-e7a0-3ccf-3cfd-9810d5db2f78/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "description": "✅  Đóng băng tiền tệ",
        "download_url": "https://drive.google.com/file/d/1M0pUmtmm2Px-V39JlZPgb0fDoT0YDB0C",
        "updated_at": "2025-03-12",
        "size": "176.96 MB"
    },
    {
        "title": "Shadow Fight 4",
        "version": "1.9.40.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9d/a0/21/9da02175-6c87-17a3-e645-8c603ae3e211/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Tăng Dame \n✅ Luôn ở chế độ đặc biệt \n✅ Đóng băng địch\n✅ Dừng thời gian",
        "download_url": "https://drive.google.com/file/d/12J_t2bmUOowDv3kKobklF_pzfbI0xr69/view",
        "updated_at": "2025-03-11",
        "size": "155.94 MB"
    },
    {
        "title": "Kaz Warrior 3",
        "version": "1.1.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/cf/ae/c1/cfaec146-5846-bc4f-04b8-c0d21bfe458b/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "description": "✅  Bất tử",
        "download_url": "https://drive.google.com/file/d/1xhO3P8_-er1yldazP_Fn1c_PgV56BYMz/view",
        "updated_at": "2025-03-10",
        "size": "146.74 MB"
    },
    {
        "title": "Into the Dead 2_",
        "version": "1.76.0.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4c/ff/26/4cff269c-0a3f-47ab-3572-026085e8caec/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Vô hạn tiền tệ\n✅  Không va chạm\n✅  Vô hạn lựu đạn\n✅  Tăng bán kính lựu đạn",
        "download_url": "https://drive.google.com/file/d/1LntMWxDsIzXd82vURSjsrAz0AyAgC9gV",
        "updated_at": "2025-03-10",
        "size": "2010.95 MB"
    },
    {
        "title": "Parking Master Multiplayer 2",
        "version": "2.9.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/e3/8e/b4/e38eb4fd-a276-e274-a4bf-b87cd1ef2947/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  No Ads\n✅  Đóng băng nhiên liệu\n✅  Không người\n✅  Không hư hỏng",
        "download_url": "https://drive.google.com/file/d/1hGeD1vDBTFH338zA-B0Io3VLFQ-Qkaeh/view",
        "updated_at": "2025-03-08",
        "size": "1390.84 MB"
    },
    {
        "title": "The Walking Zombie 2",
        "version": "3.33.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4d/ae/5d/4dae5db5-982b-494b-3cc5-30a9d274b804/AppIcon-0-0-1x_U007emarketing-0-5-0-85-220.png/350x350bb.jpg",
        "description": "✅ Bạc không giới hạn\n✅ Vàng không giới hạn\n✅ Bất tử\n✅ Đạn không giới hạn -> Sẽ không giảm.\n✅ Nạp đạn tức thời\n✅ Tăng tốc độ bắn\n✅ Không giật\n✅ Không lan\n✅ Không giật",
        "download_url": "https://drive.google.com/file/d/1jbxMi8x1Z2-rCmOgG4oE6rUc7x858ZZk/view",
        "updated_at": "2025-03-06",
        "size": "613.92 MB"
    },
    {
        "title": "Boom Karts",
        "version": "1.51.0",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ee/6b/54/ee6b545e-a0d6-5c47-93e4-3417d2fbbb2d/AppIcon-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅  Mở khoá All Xe\n✅  Mở khoá All Emotes",
        "download_url": "https://drive.google.com/file/d/1QkJ0DtSC9ypaNEH-ZsgRrFvXNfJi1NOi/view",
        "updated_at": "2025-03-05",
        "size": "283.76 MB"
    },
    {
        "title": "Bid Master",
        "version": "0.6.3",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/0a/56/9a/0a569ade-5daf-d97f-c40a-ee787bfd34eb/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  Free Shop",
        "download_url": "https://drive.google.com/file/d/1gmhHDOMVZkXI2yJFlAll5tNgPWuIMhU7/view",
        "updated_at": "2025-03-05",
        "size": "199.66 MB"
    },
    {
        "title": "Combo Clash",
        "version": "1.8.5",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cd/f1/bf/cdf1bfa5-86b0-96fe-7f45-1f8126078eed/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅  No Ads\n✅  Đóng băng tài nguyên\n✅  Premium",
        "download_url": "https://drive.google.com/file/d/1yJQlD7Ob09PKNHWPzUBhk1x6XZzvxUEI/view",
        "updated_at": "2025-03-05",
        "size": "92.50 MB"
    },
    {
        "title": "Monster Slayer_",
        "version": "3.0.23.",
        "image": "https://play-lh.googleusercontent.com/-ZNqC90P6XCrHO5JctPbXyed9l-cEGvbPiBtMcQdiO6ss6VgUoAajJlw1OmPrVilwcs=w240-h480-rw",
        "description": "✅Tiền tệ không giới hạn \n✅ Bất tử",
        "download_url": "https://drive.google.com/file/d/1tscNCdJ3oBx_bKnQmM4rfNiUSliwD1ta",
        "updated_at": "2025-03-05",
        "size": "152.11 MB"
    },
    {
        "title": "Fieldrunners 2",
        "version": "1.9.180445",
        "image": "https://ios.codevn.net/wp-content/uploads/2020/04/Fieldrunners-2.png",
        "description": "✅  Vô hạn tiền ( tắt sau khi nhận )\n✅  Bất tử\n✅  Vô hạn xu",
        "download_url": "https://drive.google.com/file/d/1AmBgcmUpbpihQVl72UHQE6O4cj7OjLGz/view",
        "updated_at": "2025-03-04",
        "size": "66.78 MB"
    },
    {
        "title": "Live or Die 1",
        "version": "0.2.465",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/51/1a/f8/511af8a2-bfeb-0094-8626-a9f543cfc4c1/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "description": "✅ Bất tử\n✅ Nhận Vô hạn vật phẩm từ hòm thư\n✅  Free Crafting\n✅ Đóng băng nhiên liệu\n✅ Đóng băng điểm kỹ năng",
        "download_url": "https://drive.google.com/file/d/1yzhhHuc7MOJoJCZHh1PnsilOvFbOjner",
        "updated_at": "2025-03-03",
        "size": "309.89 MB"
    },
    {
        "title": "PunBall",
        "version": "5.7.0.",
        "image": "https://play-lh.googleusercontent.com/Lz6YuTsdIaTonMIfPdbVBl3zuiTpyWXwPltfQiBNY5e3JPmT1dmCQZFelOtqOCLAcFc=w480-h960-rw",
        "description": "✅  One Hit \n✅  Quái thiểu năng",
        "download_url": "https://drive.google.com/file/d/1pzH0fZbA8RbeEB5JSodBfyTzvmTDJ77S/view",
        "updated_at": "2025-03-03",
        "size": "163.23 MB"
    },
    {
        "title": "LEGO Hill Climb Adventures",
        "version": "2.0.1.",
        "image": "https://play-lh.googleusercontent.com/_cQtA1nIP6jk0rNmAiNf_qijaqnD0BAM1hn-MJbOFMhh23UgT3Sibdn5hyj-QOI-DJI=w480-h960-rw",
        "description": "✅ Vô hạn tài nguyên ( tiêu 1 ít )",
        "download_url": "https://drive.google.com/file/d/1YdVH-gg_n-QsYTB31c3jSjhxWxlbgrK7/view",
        "updated_at": "2025-03-03",
        "size": "665.78 MB"
    },
    {
        "title": "Earth Inc",
        "version": "4.6.0.",
        "image": "https://play-lh.googleusercontent.com/Hd3FVg7w214wNa_42EyWFD-u2cjjyfyRXIVsUE6nT_-otayp1RqovJ3k3wLNwjFz9w2T=w480-h960-rw",
        "description": "✅  Vô hạn Vàng\n✅  Vô hạn kim cương\n✅  Free shop",
        "download_url": "https://drive.google.com/file/d/1Op0bzUQOr88hYFx9O6n95a5wOdQPPEYX/view",
        "updated_at": "2025-03-03",
        "size": "76.85 MB"
    },
    {
        "title": "Pocket Mortys",
        "version": "2.38.0.",
        "image": "https://play-lh.googleusercontent.com/EFJrzh8wi4W0GLlfBL_MCz9ErPamKyeDTvAmdbmct2iuF2jdBC-vOQxWfvCMcUkdBBjG=w480-h960-rw",
        "description": "✅  Tiền tệ vô hạn ",
        "download_url": "https://drive.google.com/file/d/1dG8JWcgep5J2Qn1fgnleerQke-kbqJK3/view",
        "updated_at": "2025-03-03",
        "size": "102.44 MB"
    },
    {
        "title": "Zombie Tsunami ",
        "version": "4.6.3",
        "image": "https://cdn.tgdd.vn/2020/04/GameApp/unnamed(2)-200x200.png",
        "description": "✅  Free Shop  \n✅  IGG ( gold,gems,pet,.. ) ( xem hướng dẫn mod trong telegram )",
        "download_url": "https://drive.google.com/file/d/1mDqtZ-NdRdqY7M-0-M2T9Fg-iZIDPrji/view",
        "updated_at": "2025-03-03",
        "size": "117.61 MB",
        "fake_downloads": 914571
    },
    {
        "title": "Royale Defense",
        "version": "0.9.4.",
        "image": "https://play-lh.googleusercontent.com/YSalwlpQ2VtaSuaZyPkYu6f-b0-ZyHvp_AbsfqKW2Q2F4ZNpQ_r8y0NN2Bi7wGuKRw=w480-h960-rw",
        "description": "✅  Vô hạn tài nguyên \n✅  Bất tử  \n✅  One hit  \n✅  Tăng tầm đánh ",
        "download_url": "https://drive.google.com/file/d/1Th5XECpqyqiNPcByXm7fvGQ84lM5MSfu/view",
        "updated_at": "2025-03-01",
        "size": "96.54 MB"
    },
    {
        "title": "Raptor Evolution",
        "version": "1.0.12.",
        "image": "https://play-lh.googleusercontent.com/hLUngmE1GBEZwM4zqNlW5lQo86kX_m3cU2DZTmIq2b34_G4Bk9KyzuaPGBeiyKlQaC8=w480-h960-rw",
        "description": "✅ Vô hạn tài nguyên  \n✅ Chi phí năng lượng \n✅ Nâng cấp dễ dàng  \n✅ Free shop",
        "download_url": "https://drive.google.com/file/d/1AixVF_uPv7cDm6j5zELmQ2I-lg2qukcp/view",
        "updated_at": "2025-02-28",
        "size": "263.32 MB"
    },
    {
        "title": "IdleMagicSchool",
        "version": "1.1.58.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/83/4a/cb/834acbfe-7143-99ef-c35f-f5b376b87680/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
        "description": "✅  Vô hạn kim cương  \n✅  No Ads ",
        "download_url": "https://drive.google.com/file/d/1KYtFvHdudOzq6CaOitpfyw3LKP1DkVe2/view",
        "updated_at": "2025-02-28",
        "size": "287.16 MB"
    },
    {
        "title": "Swamp Attack 2",
        "version": "1.0.72.",
        "image": "https://play-lh.googleusercontent.com/9BvntL3P_oG8vBPrYq7TI3Z2bLzCZZSxHPs-EJgD5UaCaOgOgWlHMvNxv4_K26m2ZBI=w480-h960-rw",
        "description": "✅  Vô hạn Vàng \n✅  Vô hạn kim cương  \n✅  Vô hạn thẻ nhân vật  \n✅  Vô hạn năng lượng  \n✅  Quái thiểu năng ",
        "download_url": "https://drive.google.com/file/d/1AfZIVVJDeKtSB_UocXY6IjwYniGUj-wl/view",
        "updated_at": "2025-02-28",
        "size": "162.63 MB"
    },
    {
        "title": "Zombastic",
        "version": "1.1.0.",
        "image": "https://play-lh.googleusercontent.com/S2elLEZk8g7rnSCrEerIaa4ffTua-Q0XX7yjgnPBI7UmttV7K7-NaahMpBx8JOT4wqg=w480-h960-rw",
        "description": "✅  Vô hạn tài nguyên ( tắt khi vô trận ) ",
        "download_url": "https://drive.google.com/file/d/1whxcUP_Jcdg02TL6HDlotVZV8bW5tgyY/view",
        "updated_at": "2025-02-28",
        "size": "123.52 MB"
    },
    {
        "title": "Stick Cricket Clash",
        "version": "1.9.1.",
        "image": "https://play-lh.googleusercontent.com/nC67Ahgw7l5sf43X0PZ9dhEoLVlWuwsTkqUUvZIXYndHxiL9c3HUtNsNPabmmSsSwEE=w480-h960-rw",
        "description": "✅  Đóng băng Vàng,Kim cương \n✅  Auto win \n✅  Coin\n✅ Xem quoảng cáo nhận ",
        "download_url": "https://drive.google.com/file/d/1njlU0a4suq_zXmGnqPQtmTd1uNvv7l42/view",
        "updated_at": "2025-02-28",
        "size": "81.50 MB"
    },
    {
        "title": "Ninja Must Die",
        "version": "1.0.78.",
        "image": "https://play-lh.googleusercontent.com/lyY1488cIRzogSXKa1KYiE5YWqqxdZ2bDDzWViTEov4sxyrkdrwHeeWgrZg76iT5C8vY=s96-rw",
        "description": "✅ Bất tử \n✅ Nhảy vô hạn ",
        "download_url": "https://drive.google.com/file/d/1Hp20psnccqANj72tvTpvlR4fEPEuXYJX/view",
        "updated_at": "2025-02-26",
        "size": "2244.51 MB"
    },
    {
        "title": "CapybaraGo!",
        "version": "1.5.4.",
        "image": "https://play-lh.googleusercontent.com/9NUCRwsJXj9NyAlmVva_cWrgunQ2E0NuEQeqrZ7rCWGu4GYnlDm0xu_Pfjts414SvHU=w480-h960-rw",
        "description": "✅ Speed Game",
        "download_url": "https://drive.google.com/file/d/1rkGI_Y2V9VxndljGKVPpbmfVB6lq8XwG/view",
        "updated_at": "2025-02-26",
        "size": "214.03 MB",
        "fake_downloads": 964571
    },
    {
        "title": "Knights Never Die",
        "version": "1.1.3.",
        "image": "https://play-lh.googleusercontent.com/neWWCOFDYz3zXknlRXZq21FhTPPYUFlX0LcHcQBFvNF8yQBjEAD4EQVY5dRrHvK-tjaO=w480-h960-rw",
        "description": "✅ Đóng băng tài nguyên\n✅ Tắt khi ko dùng đến ",
        "download_url": "https://drive.google.com/file/d/10GAFMUxv-bIKrHEcfEVbi3ORi36oB3AY/view",
        "updated_at": "2025-02-26",
        "size": "251.49 MB"
    },
    {
        "title": "Gaming Internet Cafe",
        "version": "6.9",
        "image": "https://play-lh.googleusercontent.com/JmL-uUFkvW0dIHVHvXWN8yhYi2ptS0QPSFLS9EskkX7mRwuMDT2G5ZSLTbUq7VjWrG_U=w480-h960-rw",
        "description": "✅ Vô Hạn Cash  \n✅ Vô Hạn Rp  \n✅ Free shop",
        "download_url": "https://drive.google.com/file/d/1cilKVoZXaMEDsO_usgtzTmJdM2dz6Jny/view",
        "updated_at": "2025-02-26",
        "size": "255.13 MB"
    },
    {
        "title": "Omega Royale",
        "version": "1.0.3.",
        "image": "https://play-lh.googleusercontent.com/bOuNzdxXBpv3BNFmVEajIL70QTUciqi5iaoFSz6ay-IJ7dPtNrwDXrJ29DBYVwb3Y0k=w480-h960-rw",
        "description": "✅ Unlock Vip \n✅ Luôn có thể sử dụng kỹ năng",
        "download_url": "https://drive.google.com/file/d/1zN0lwl7DhakiYdZZ5Ve6WrE8m6dt0hKH/view",
        "updated_at": "2025-02-25",
        "size": "178.57 MB"
    },
    {
        "title": "PullPP Heroes",
        "version": "1.4.0.",
        "image": "",
        "description": "No match found.",
        "download_url": "https://drive.google.com/file/d/1OJr3uk0PoifdDLBB4WJJ2UQuNIggoLvu/view",
        "updated_at": "2025-02-25",
        "size": "225.30 MB"
    },
    {
        "title": "Galaxy Attack: Space Shooter",
        "version": "1.874",
        "image": "https://images.sftcdn.net/images/t_app-icon-m/p/db0243f1-603e-46c2-98ef-4218545fe9fa/528456874/space-shooter-galaxy-attack-premium-logo",
        "description": "✅ 1 Hit - tắt khi đánh boss\n✅ Bất Tử - bật trước khi vô trận",
        "download_url": "https://drive.google.com/file/d/1OZ5lSHPBmr2UUpGktmISJow_-4HaB4As",
        "updated_at": "2025-02-25",
        "size": "211.88 MB"
    },
    {
        "title": "Space Survivor",
        "version": "1.3.9.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9b/9d/81/9b9d819a-7861-1015-4c20-510e3328e9d0/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
        "description": "✅ Kim cương \n✅ Vàng \n✅ Năng lượng \n✅ Chìa khóa rương  \n✅ Đá Tài Năng \n✅ Vé ADS \n✅ Mã thông báo kỹ năng \n✅ Sách củng cố \n✅ Nâng cấp các thành phần \n✅ Tầm tấn công  \n✅ Buff Hp,Dame\n✅ Chỉ cần trang bị và tháo trang bị",
        "download_url": "https://drive.google.com/file/d/1VUUafNjz7Yzh0cHVvYcorwMK1kVaWLQy/view",
        "updated_at": "2025-02-24",
        "size": "151.29 MB"
    },
    {
        "title": "Monster Slayer",
        "version": "3.0.22.",
        "image": "https://play-lh.googleusercontent.com/-ZNqC90P6XCrHO5JctPbXyed9l-cEGvbPiBtMcQdiO6ss6VgUoAajJlw1OmPrVilwcs=w240-h480-rw",
        "description": "✅Tiền tệ không giới hạn \n✅ Bất tử",
        "download_url": "https://drive.google.com/file/d/10XJcv6DzkHDnRNNqjZotXOoWKP-PUiKL/view",
        "updated_at": "2025-02-24",
        "size": "143.78 MB"
    },
    {
        "title": "APEX Racer",
        "version": "0.9.24.",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a3/b7/3e/a3b73efd-db51-d19c-c83b-eed71d21d9b3/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "description": "✅ Free Shop",
        "download_url": "https://drive.google.com/file/d/1JXMrEr8uln2FA-NVfU7XnhRHKtQgiQsC/view",
        "updated_at": "2025-02-23",
        "size": "172.62 MB"
    },
    {
        "title": "Loot Heroes",
        "version": "1.3.1.",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-FW3oaWaraiP2nDhalkGGtLbIOwLMHFSo2g&s",
        "description": "✅ Đóng băng tiền tệ \n✅ Tiền tệ không giới hạn -> Kiếm một ít. \n✅ Chế độ God -> Bẫy vẫn gây sát thương. \n✅ One Hit \n✅ Mở khóa tất cả anh hùng \n✅ No Ads",
        "download_url": "https://drive.google.com/file/d/1-Bc_WP0T6hKzo3ng7VotDQEMEqnvaRYc/view",
        "updated_at": "2025-02-22",
        "size": "313.63 MB"
    },
    {
        "title": "Snack Bar",
        "version": "1.0.164.",
        "image": "https://img.utdstc.com/icon/014/95a/01495ae884005faffdb442a6d3bde823de1f0ececc120e28c69296c2a72317ed:200",
        "description": "✅ Đóng băng tiền ",
        "download_url": "https://drive.google.com/file/d/1zWDRFkLn9LUEY7ZU5YDnC4UW8jekRrpR/view",
        "updated_at": "2025-02-22",
        "size": "166.83 MB"
    },
    {
        "title": "Blood Invasion",
        "version": "1.7.0.",
        "image": "https://play-lh.googleusercontent.com/L19k_KIEwOKHgGvx19u0i6SJ8e13UoYzA8z4OLPpWbrnPY4ZNYpMAVNOJYYYYHGKpw",
        "description": "✅ Nâng cấp nhân vật Free  \n✅ No Ads \n✅ IGG ( giá trị i4 )",
        "download_url": "https://drive.google.com/file/d/1PlECHImkJ2FRsK3KK4Nu2XbzOhowpBig/view",
        "updated_at": "2025-02-22",
        "size": "208.22 MB"
    },
    {
        "title": "Dream Blast",
        "version": "1.81.0.",
        "image": "https://images.sftcdn.net/images/t_app-icon-m/p/98719744-f08b-4e7d-b5ec-cb218ba55a21/777043118/angry-birds-dream-blast-logo",
        "description": "✅ Di chuyển vô hạn \n✅ Mạng vô hạn \n✅ Booster vô hạn",
        "download_url": "https://drive.google.com/file/d/1PpxRLS_FPnV8HNCloLnJ7_TSalR69aam/view",
        "updated_at": "2025-02-21",
        "size": "141.39 MB"
    },
    {
        "title": "Real Moto 2",
        "version": "1.2.765.",
        "image": "https://play-lh.googleusercontent.com/FoiqFK1LMqpL-HJmtpl14ARDouCWTVVQ3yt-HIswJxCWJlBoCPok1ixQRc7fb72FxGg",
        "description": "✅ Free Shop   ????  Chỉ áp dụng với Trollstore ( cài đè game hack lên game gốc appstore ) ",
        "download_url": "https://drive.google.com/file/d/1oGl3eUNZ2iC1D4sCIj016N3_1ubd43mQ/view",
        "updated_at": "2025-02-20",
        "size": "192.15 MB"
    },
    {
        "title": "GTA San V13",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b2.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/v12.jpg",
        "description": "✅Mod xe Full Wave  \n✅mod Nhân vật naruto , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/15DiL3URLqS036E9PMCSrcM88S9uRehTy/view?usp=drive_link",
        "version": "2.02.07",
        "updated_at": "2024-08-20",
        "size": "1.96 GB"
    },
    {
        "title": "GTA San V12",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/v12.jpg",
        "description": "✅Mod xe ab ,wave trắng  \n✅mod Nhân vật , Còi, Pô, phóng ",
        "download_url": "https://drive.google.com/drive/folders/1UYNfrHlxoQ7iFKidbYyvxT8t-ByvluUM?usp=drive_link",
        "version": "2.02.07",
        "updated_at": "2024-08-20",
        "size": "1.96 GB"
    },
    {
        "title": "GTA San V11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V11.jpg",
        "description": "✅Mod xe ab ,wave hồng  \n✅mod Nhân vật , Còi, Pô, phóng ",
        "download_url": "https://drive.google.com/drive/folders/1UYNfrHlxoQ7iFKidbYyvxT8t-ByvluUM?usp=drive_link",
        "version": "2.02.07",
        "updated_at": "2024-08-20",
        "size": "1.96 GB"
    },
    {
        "title": "GTA San V10 ",
        "version": "2.02.07",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V10.jpg",
        "description": "✅Mod xe dream,wave hồng  \n✅mod Nhân vật , Còi, Pô, phóng ",
        "download_url": "https://drive.google.com/drive/folders/1tZNPm0DcKcP-p8jwOlZUEEo4FggwxyQ2?usp=drive_link",
        "updated_at": "2024-08-20",
        "size": "1.96 GB"
    },
    {
        "title": "GTA San V15",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V15.jpg",
        "description": "✅Mod xe điện , siêu xe  \n✅mod Nhân vật , Còi, Pô, phóng ",
        "download_url": "https://drive.google.com/file/d/1v1J_1AZawZbyPQZ_dsF4KwzRPJw286m1/view?usp=drive_link",
        "version": "2.02.07",
        "updated_at": "2024-08-20",
        "size": "1.96 GB"
    },
    {
        "title": "GTA: SAN F6",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/IMG_0638.jpeg",
        "description": "✅Mod xe Vario\n✅mod Nhân vật , Còi, Pô",
        "download_url": "https://drive.google.com/file/d/18q3Fs4KUvUH5VBnPbpT0C50zfo8DwvAD",
        "updated_at": "2024-08-14",
        "size": "1.79 GB"
    },
    {
        "title": "GTA: SAN F5",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/IMG_0637.jpeg",
        "description": "✅Mod xe Vario,dream,wave \n✅mod Nhân vật  xăm trổ , Còi, Pô",
        "download_url": "https://drive.google.com/file/d/1tcDLx_UVIEE6ONX6DczR-sHIlvBVzeOV",
        "updated_at": "2024-08-14",
        "size": "1.87 GB"
    },
    {
        "title": "GTA: SAN F4",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/IMG_0636.jpeg",
        "description": "✅Mod Full Khối phân lớn\n✅mod Nhân vật xăm trổ  , Còi, Pô",
        "download_url": "https://drive.google.com/file/d/1rwJpq94aZklmVNA0Ansagz6K5_3ITS_A",
        "updated_at": "2024-08-14",
        "size": "1.85 GB"
    },
    {
        "title": "Back Up GTA ( dân tổ,naruto )",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "description": "✅Back Up GTA ( dân tổ,naruto )\n  ✅ Lấy xe ✅ nhân vật ✅ máu ✅ tiền ✅ vũ khí ",
        "download_url": "https://drive.google.com/file/d/188i4e4Ju467TOsRjh9TtoaVcTeBSFn5k",
        "version": "1.0",
        "updated_at": "2025-05-17",
        "size": "0.06 MB"
    },
    {
        "title": "Back Up GTA ( boy phố )",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "description": "✅Back Up GTA ( boy phố ) ✅ Lấy xe ✅ nhân vật ✅ máu ✅ tiền ✅ vũ khí ",
        "download_url": "https://drive.google.com/file/d/1lEHpocSGnVigPlsABMNo7Kq3Ht3iD6R1",
        "version": "1.0",
        "updated_at": "2025-05-17",
        "size": "0.06 MB"
    },
    {
        "title": "GTA San F17",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/F17.jpg",
        "description": "✅Mod xe Full Dream  \n✅mod Nhân vật Boy phố   , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1vqTesp9Venw8MsIirkX0w41ygofZKXDR",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.85 GB"
    },
    {
        "title": "GTA San F16",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/F16.jpg",
        "description": "✅Mod xe Full sonic  \n✅mod Nhân vật Boy Phố  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1t-WvrJp7H7wzE0yMEEcylZJ16GyH5PPZ",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.98 GB"
    },
    {
        "title": "GTA: SAN V2.2",
        "version": "2.02.07",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/IMG_9521.jpeg",
        "description": "✅Mod xe dream, khối phân lớn\n✅mod Nhân vật , Còi, Pô, cờ VN, cảnh sát \n",
        "download_url": "https://drive.google.com/file/d/1ffXKKLpTfx9yUWl00FTEr-6DjKRSSd4a",
        "updated_at": "2025-05-15",
        "size": "1.89 GB"
    },
    {
        "title": "GTA San F14",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/F14.jpg",
        "description": "✅Mod xe  \n✅mod Nhân vật Boy Phố  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1oXxAkhbkGfKEQ95LhXSYakq9Np5ai_eZ",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "2 GB"
    },
    {
        "title": "GTA San F9",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/F9.jpg",
        "description": "✅Mod xe Full Wave  \n✅mod Nhân vật Boy Phố  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1-csAxJoVSNrkaO_CAr9eceoPaHyLsKOJ",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.91 GB"
    },
    {
        "title": "GTA: SAN V2.1",
        "version": "2.02.07",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b2.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V2.1.jpg",
        "description": "✅Mod xe wave \n✅mod Nhân vật naruto  , Còi, Pô, Phóng , cảnh sát \n",
        "download_url": "https://drive.google.com/drive/folders/12CtCIqaHeHqvrN7ZDuWL68xaZ_X2NFie?usp=drive_link",
        "updated_at": "2025-05-15",
        "size": "1.89 GB"
    },
    {
        "title": "GTA San N17",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b2.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/N17.jpg",
        "description": "✅Mod xe Full Dream  \n✅mod Nhân vật Naruto  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1jVw8GTvmfqULAezhNn7Q3KzIpNvkPzPs",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.68 GB"
    },
    {
        "title": "GTA San N16",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b2.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/N16.jpg",
        "description": "✅Mod xe Full sonic  \n✅mod Nhân vật Naruto  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1j55vQDFFkjSOLR0w_r4j1zstKiNXLUTR",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.81 GB"
    },
    {
        "title": "GTA San N14",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b2.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/n14.jpg",
        "description": "✅Mod xe  \n✅mod Nhân vật Naruto  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1EtY8IsLGLhg_FyhbSjHwZAN-Xlsu98Hy",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.81 GB"
    },
    {
        "title": "GTA San N9",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b2.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/N9.jpg",
        "description": "✅Mod xe Full Wave  \n✅mod Nhân vật Naruto  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1atIGIDQ3lnXcZoFltkTIAGUKbR0S4gPY",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.81 GB"
    },
    {
        "title": "GTA San V17",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V17.jpg",
        "description": "✅Mod xe Full Dream\n✅mod Nhân vật dân tổ , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1JvVcfpQ-kq5QmFE_CxhlHkIQ4dfpbD4r&export=download&authuser=0",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.68 GB"
    },
    {
        "title": "GTA San V16",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/v16.jpg",
        "description": "✅Mod xe Full sonic  \n✅mod Nhân vật dân tổ , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1Hx7O0otojjxAh8AEbhl6SAGoT4revBPv&export=download&authuser=0",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.81 GB"
    },
    {
        "title": "GTA San V14",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V14.jpg",
        "description": "✅Mod xe  \n✅mod Nhân vật dân tổ , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1PjrDd9_TlDNO2kDExRiDAyL7yHqte2Nr&export=download&authuser=0",
        "version": "2.02.11",
        "updated_at": "2025-05-17",
        "size": "1.86 GB"
    },
    {
        "title": "GTA: SAN V9",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V9.jpg",
        "description": "\n✅Mod xe wave \n✅mod Nhân vật dân tổ  , Còi, Pô ",
        "download_url": "https://www.mediafire.com/file/p3nayagmfn8q560/GTA-_SAN_V9_2.02.11_1690510670.ipa/file",
        "updated_at": "2025-05-15",
        "size": "1.86 GB"
    },
    {
        "title": "GTA: SAN V8",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V8.jpg",
        "description": "\n✅Mod xe wave \n✅mod Nhân vật dân tổ  , Còi, Pô ",
        "download_url": "https://www.mediafire.com/file/udjoy79o2tq7615/GTA-_SAN_V8_2.02.11_1688735560.ipa/file",
        "updated_at": "2025-05-15",
        "size": "1.86 GB"
    },
    {
        "title": "GTA: SAN V7",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V7.jpg",
        "description": "\n✅Mod xe wave,dream \n✅mod Nhân vật dân tổ  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1r5zLzz2lXWks7wpzM8Vjdj5_NBWwIkAz",
        "updated_at": "2025-05-15",
        "size": "1.86 GB"
    },
    {
        "title": "GTA: SAN V6",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/IMG_9525.jpeg",
        "description": "\n✅Mod xe Vario\n✅mod Nhân vật dân tổ  , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/1lghcNqPxRcrNXF6O_btl8Piy-txniDZ7",
        "updated_at": "2025-05-15",
        "size": "1.62 GB"
    },
    {
        "title": "GTA: SAN V5",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/IMG_9527.jpeg",
        "description": "✅Mod xe Vario,dream,wave \n✅mod Nhân vật  dân tổ , Còi, Pô",
        "download_url": "https://drive.google.com/file/d/1MwMTxxPnG8ptgXF89XchHhHDoaka4ejf",
        "updated_at": "2025-05-15",
        "size": "1.70 GB"
    },
    {
        "title": "GTA: SAN V4",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/IMG_9528.jpeg",
        "description": "✅Mod Full Khối phân lớn \n✅mod Nhân vật  dân tổ , Còi, Pô",
        "download_url": "https://drive.google.com/file/d/1UAefZmgijwfOEu23zTI8ynMPOUQJKeBe",
        "updated_at": "2025-05-15",
        "size": "1.68 GB"
    },
    {
        "title": "GTA: SAN V3",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V3.jpg",
        "description": "✅Mod xe dream,wave \n✅mod Nhân vật , Còi, Pô, phóng, cảnh sát ",
        "download_url": "https://drive.google.com/file/d/1NxbraoiVtHOYidgV8gy8qYpqgR0xJfha",
        "updated_at": "2025-05-15",
        "size": "2.01 GB"
    },
    {
        "title": "GTA: SAN V2",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/v2.jpg",
        "description": "✅Mod xe wave \n✅mod Nhân vật , Còi, Pô, phóng \n",
        "download_url": "https://drive.google.com/file/d/1GcTawRPTJmBdIXPzAZ59occkffbJVZe0",
        "updated_at": "2025-05-15",
        "size": "1.95 GB"
    },
    {
        "title": "GTA: SAN V1",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b3.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/v2.jpg",
        "description": "✅Mod xe wave \n✅mod Nhân vật dân tổ , Còi, Pô \n",
        "download_url": "https://www.mediafire.com/file/gna8q9ilan5gkf8/GTA-_SA_2.02.11_1690509724.ipa/file",
        "updated_at": "2025-05-15",
        "size": "1.95 GB"
    },
    {
        "title": "GTA San V13",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b2.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/v12.jpg",
        "description": "✅Mod xe Full Wave  \n✅mod Nhân vật naruto , Còi, Pô ",
        "download_url": "https://drive.google.com/file/d/15DiL3URLqS036E9PMCSrcM88S9uRehTy/view?usp=drive_link",
        "version": "2.02.07",
        "updated_at": "2024-08-20",
        "size": "1.96 GB"
    },
    {
        "title": "GTA San V12",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/v12.jpg",
        "description": "✅Mod xe ab ,wave trắng  \n✅mod Nhân vật , Còi, Pô, phóng ",
        "download_url": "https://drive.google.com/drive/folders/1UYNfrHlxoQ7iFKidbYyvxT8t-ByvluUM?usp=drive_link",
        "version": "2.02.07",
        "updated_at": "2024-08-20",
        "size": "1.96 GB"
    },
    {
        "title": "GTA San V11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V11.jpg",
        "description": "✅Mod xe ab ,wave hồng  \n✅mod Nhân vật , Còi, Pô, phóng ",
        "download_url": "https://drive.google.com/drive/folders/1UYNfrHlxoQ7iFKidbYyvxT8t-ByvluUM?usp=drive_link",
        "version": "2.02.07",
        "updated_at": "2024-08-20",
        "size": "1.96 GB"
    },
    {
        "title": "GTA San V10 ",
        "version": "2.02.07",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V10.jpg",
        "description": "✅Mod xe dream,wave hồng  \n✅mod Nhân vật , Còi, Pô, phóng ",
        "download_url": "https://drive.google.com/drive/folders/1tZNPm0DcKcP-p8jwOlZUEEo4FggwxyQ2?usp=drive_link",
        "updated_at": "2024-08-20",
        "size": "1.96 GB"
    },
    {
        "title": "GTA San V15",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/V15.jpg",
        "description": "✅Mod xe điện , siêu xe  \n✅mod Nhân vật , Còi, Pô, phóng ",
        "download_url": "https://drive.google.com/file/d/1v1J_1AZawZbyPQZ_dsF4KwzRPJw286m1/view?usp=drive_link",
        "version": "2.02.07",
        "updated_at": "2024-08-20",
        "size": "1.96 GB"
    },
    {
        "title": "GTA: SAN F6",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/IMG_0638.jpeg",
        "description": "✅Mod xe Vario\n✅mod Nhân vật , Còi, Pô",
        "download_url": "https://drive.google.com/file/d/18q3Fs4KUvUH5VBnPbpT0C50zfo8DwvAD",
        "updated_at": "2024-08-14",
        "size": "1.79 GB"
    },
    {
        "title": "GTA: SAN F5",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/IMG_0637.jpeg",
        "description": "✅Mod xe Vario,dream,wave \n✅mod Nhân vật  xăm trổ , Còi, Pô",
        "download_url": "https://drive.google.com/file/d/1tcDLx_UVIEE6ONX6DczR-sHIlvBVzeOV",
        "updated_at": "2024-08-14",
        "size": "1.87 GB"
    },
    {
        "title": "GTA: SAN F4",
        "version": "2.02.11",
        "image": "https://tiptipios.github.io/chanthuhoi/index/b1.jpg",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/IMG_0636.jpeg",
        "description": "✅Mod Full Khối phân lớn\n✅mod Nhân vật xăm trổ  , Còi, Pô",
        "download_url": "https://drive.google.com/file/d/1rwJpq94aZklmVNA0Ansagz6K5_3ITS_A",
        "updated_at": "2024-08-14",
        "size": "1.85 GB"
    },
    {
        "title": "HD Tạo dns ",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/38/db/07/38db072e-1c90-9d66-3733-ddcda5a25a78/AppIcon-1739965646-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅",
        "download_url": "https://t.me/gamemodios/1703",
        "version": "1.109.1",
        "updated_at": "2024-08-14",
        "size": "... MB "
    },
    {
        "title": "Free Fire Menu Dylib All OB",
        "version": "All version ",
        "image": "https://cdn.jsdelivr.net/gh/tiptipios/ios@main/IMG_9654.jpeg",
        "description": " \n dylib: \n ✅Speed 2,4x \n ✅Aim AWM \n ✅Magic \n ✅Hs Cu \n ✅Nhẹ Tâm \n ✅AimFov \n ✅AimLock \n ✅Norecoil \n ✅Xoá hoạt ảnh \n ✅AimCope \n ✅AimCopeLock \n ✅Mod Hành động Lv7,8,... \n ✅Mod Hành động Biến hình \n ✅Mod Skin Súng,Quần áo ( Sử dụng kèm dns / ko nên sử dụng acc chính )",
        "download_url": "https://oklink.cfd/SpFe",
        "updated_at": "2025-05-21",
        "size": "... MB "
    },
    {
        "title": "Free Fire Menu H5GG All OB",
        "version": "All version ",
        "image": "https://cdn.jsdelivr.net/gh/tiptipios/ios@main/IMG_9654.jpeg",
        "description": "✅ H5GG: \n ✅Speed 2,4x \n ✅Aim AWM \n ✅Magic \n ✅Hs Cu \n ✅Nhẹ Tâm \n ✅AimFov \n ✅AimLock \n ✅Norecoil \n ✅Xoá hoạt ảnh \n ✅AimCope \n ✅AimCopeLock \n ✅Mod Hành động Lv7,8,... \n ✅Mod Hành động Biến hình \n ✅Mod Skin Súng,Quần áo ( Sử dụng kèm dns / ko nên sử dụng acc chính )",
        "download_url": "https://oklink.cfd/UzAt",
        "updated_at": "2025-05-21",
        "size": "... MB"
    },
    {
        "title": "Headshot 100 (filza )",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/38/db/07/38db072e-1c90-9d66-3733-ddcda5a25a78/AppIcon-1739965646-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ ✅  Headshot 100%",
        "download_url": "https://oklink.cfd/euc",
        "version": "1.109.1",
        "updated_at": "2024-08-14",
        "size": "... MB "
    },
    {
        "title": "Nhẹ tâm (filza)",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/38/db/07/38db072e-1c90-9d66-3733-ddcda5a25a78/AppIcon-1739965646-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ ✅  Nhẹ tâm",
        "download_url": "https://oklink.cfd/VDW",
        "version": "1.109.1",
        "updated_at": "2024-08-14",
        "size": "... MB "
    },
    {
        "title": "Magic(filza)",
        "version": "1.109.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/1c/12/fa1c12d5-aa1c-f9ef-2bf4-33c15a87d5a2/AppIcon-1739965179-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ ✅  Magic",
        "download_url": "https://oklink.cfd/7PA",
        "updated_at": "2025-05-15",
        "size": "... MB "
    },
    {
        "title": "Nhẹ tâm ( imazingapp )",
        "version": "1.109.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/1c/12/fa1c12d5-aa1c-f9ef-2bf4-33c15a87d5a2/AppIcon-1739965179-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ ✅  Nhẹ tâm",
        "download_url": "https://oklink.cfd/WCKa",
        "updated_at": "2024-08-20",
        "size": "... MB "
    },
    {
        "title": "Headshot 100 ( imazingapp )",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/1c/12/fa1c12d5-aa1c-f9ef-2bf4-33c15a87d5a2/AppIcon-1739965179-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ ✅  Headshot 100%",
        "download_url": "https://oklink.cfd/vE2r",
        "version": "1.109.1",
        "updated_at": "2024-08-20",
        "size": "... MB "
    },
    {
        "title": " Aim Neck",
        "version": "1.109.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/1c/12/fa1c12d5-aa1c-f9ef-2bf4-33c15a87d5a2/AppIcon-1739965179-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Aim Neck",
        "download_url": "https://oklink.cfd/7gp",
        "updated_at": "2025-05-15",
        "size": "... MB "
    },
    {
        "title": "Aim Head ",
        "version": "1.109.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/1c/12/fa1c12d5-aa1c-f9ef-2bf4-33c15a87d5a2/AppIcon-1739965179-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Aim Head ",
        "download_url": "https://oklink.cfd/6SQD",
        "updated_at": "2025-05-15",
        "size": "... MB "
    },
    {
        "title": "Aim Drag ",
        "version": "1.109.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/1c/12/fa1c12d5-aa1c-f9ef-2bf4-33c15a87d5a2/AppIcon-1739965179-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Aim Drag ",
        "download_url": "https://oklink.cfd/6FQr",
        "updated_at": "2025-05-15",
        "size": "... MB "
    },
    {
        "title": "Body  💛",
        "version": "1.109.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/1c/12/fa1c12d5-aa1c-f9ef-2bf4-33c15a87d5a2/AppIcon-1739965179-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Body  💛",
        "download_url": "https://oklink.cfd/VUy",
        "updated_at": "2025-05-15",
        "size": "... MB "
    },
    {
        "title": "Body 🤍 ",
        "version": "1.109.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/1c/12/fa1c12d5-aa1c-f9ef-2bf4-33c15a87d5a2/AppIcon-1739965179-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Body  🤍",
        "download_url": "https://oklink.cfd/fOJ",
        "updated_at": "2025-05-15",
        "size": "... MB "
    },
    {
        "title": "Body 💚 ",
        "version": "1.109.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/1c/12/fa1c12d5-aa1c-f9ef-2bf4-33c15a87d5a2/AppIcon-1739965179-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Body 💚",
        "download_url": "https://oklink.cfd/Etn",
        "updated_at": "2025-05-15",
        "size": "... MB "
    },
    {
        "title": "Aim Neck",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/1c/12/fa1c12d5-aa1c-f9ef-2bf4-33c15a87d5a2/AppIcon-1739965179-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Aim Neck",
        "download_url": "https://oklink.cfd/Jf6",
        "version": "1.109.1",
        "updated_at": "2024-08-20",
        "size": "... MB "
    },
    {
        "title": "Định vị Tím ",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/1c/12/fa1c12d5-aa1c-f9ef-2bf4-33c15a87d5a2/AppIcon-1739965179-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Định vị Tím ",
        "download_url": "https://oklink.cfd/eUL",
        "version": "1.109.1",
        "updated_at": "2024-08-20",
        "size": "... MB "
    },
    {
        "title": "Aim Head",
        "version": "1.109.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/38/db/07/38db072e-1c90-9d66-3733-ddcda5a25a78/AppIcon-1739965646-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Aim Head",
        "download_url": "https://oklink.cfd/ZXt",
        "updated_at": "2024-08-14",
        "size": "... MB "
    },
    {
        "title": "Aim Neck",
        "version": "1.109.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/38/db/07/38db072e-1c90-9d66-3733-ddcda5a25a78/AppIcon-1739965646-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "description": "✅ Aim Neck",
        "download_url": "https://oklink.cfd/o2j",
        "updated_at": "2024-08-14",
        "size": "... MB "
    },
    {
        "title": "Cài ipa Online ",
        "image": "https://cdn.glitch.global/a5da2f18-878d-4722-b1ad-5ae2f04638f8/63eba87b-18fd-461a-aff7-d416559e087b.image.png?v=1681996754158",
        "description": "\n ✅ ký và cài đặt ipa , ESign,Feather,GBox,Scarlet online \n ✅  Ko biết dùng ae có thể lên youtube tìm kiếm cách cài ipa cho ios ... ",
        "download_url": "https://sign.codevn.net/",
        "version": "999 ",
        "updated_at": "2025-05-15",
        "size": "... GB"
    },
    {
        "title": "Trollinstaller X ",
        "image": "https://avatars.githubusercontent.com/u/166096423?v=4",
        "description": "  \n ✅  ipa \n ✅  Dùng để cài TrollStore cho ios 14 - 17.0 \n ✅  Ko biết dùng ae có thể lên youtube tìm kiếm cách cài ipa cho ios ...",
        "download_url": "https://github.com/tiptipios/ios/raw/refs/heads/main/Trollinstaller%20X%20.ipa",
        "version": "1.0",
        "updated_at": "2024-05-16",
        "size": "6.9 Mb "
    },
    {
        "title": "sideloadly",
        "version": "999 ",
        "image": "https://sideloadly.io/icon.png",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/v2.jpg",
        "description": "\n ✅ Cài ipa bằng máy tính \n ✅  Ko biết dùng ae có thể lên youtube tìm kiếm cách cài ipa cho ios ...",
        "download_url": "https://sideloadly.io/",
        "updated_at": "2025-05-15",
        "size": "... GB"
    },
    {
        "title": "Ếch xanh ( bullfrog Assistant )",
        "version": "999 ",
        "image": "https://cdn.glitch.global/a5da2f18-878d-4722-b1ad-5ae2f04638f8/1675885d-9733-45dd-aa27-8ce443c078f4.image.png?v=1681972907415",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/v2.jpg",
        "description": "\n ✅  dùng máy tính  cài vào điện thoại \n ✅  Ko biết dùng ae có thể lên youtube tìm kiếm cách cài ipa cho ios ...",
        "download_url": "https://www.ios222.com/",
        "updated_at": "2025-05-15",
        "size": "... GB"
    },
    {
        "title": "Scarlet online ",
        "image": "https://cdn.glitch.global/a5da2f18-878d-4722-b1ad-5ae2f04638f8/584a12d2-e805-440c-a266-749f7fabb701.image.png?v=1681972843760",
        "description": "\n ✅ dưới chứ install có chữ Sign là cài đc nhé\n ✅  Ko biết dùng ae có thể lên youtube tìm kiếm cách cài ipa cho ios ...",
        "download_url": "https://usescarlet.com/#install",
        "version": "999",
        "updated_at": "2025-02-15",
        "size": "... Mb"
    },
    {
        "title": "Esgin ++ ",
        "image": "https://ios.codevn.net/wp-content/uploads/2022/09/ESign.png",
        "description": "\n ✅ cài  bằng trollstore   \n ✅ ký cài ipa ko cần cert \n ✅  Ko biết dùng ae có thể lên youtube tìm kiếm cách cài ipa cho ios ...",
        "download_url": "https://github.com/tiptipios/ios/raw/refs/heads/main/ESign-Install.tipa",
        "version": "5.0.2",
        "updated_at": "2024-05-16",
        "size": "1.4 Mb "
    },
    {
        "title": "Esgin ",
        "image": "https://ios.codevn.net/wp-content/uploads/2022/09/ESign.png",
        "description": "  \n ✅  ipa \n ✅ cài ipa game, App Hack IOS ( Cần ép chứng chỉ )\n ✅  Ko biết dùng ae có thể lên youtube tìm kiếm cách cài ipa cho ios ...",
        "download_url": "https://github.com/tiptipios/ios/raw/refs/heads/main/esign_5.0.2.ipa",
        "version": "5.0.2",
        "updated_at": "2024-05-16",
        "size": "7.5 Mb "
    },
    {
        "title": "Gbox ",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_6ZVKej1SYVB7RzIr2zLXBd6gDo0U2d5Xdg&s",
        "description": "  \n ✅  ipa \n ✅ cài ipa game, App Hack IOS ( Cần ép chứng chỉ )\n ✅  Ko biết dùng ae có thể lên youtube tìm kiếm cách cài ipa cho ios ...",
        "download_url": "https://github.com/tiptipios/ios/raw/refs/heads/main/GBox_v4.3.5.ipa",
        "version": "4.3.5",
        "updated_at": "2024-05-16",
        "size": "3.5 Mb "
    },
    {
        "title": "Feather ",
        "image": "https://github.com/tiptipios/ios/blob/main/quality_restoration_20250516105844797.jpeg?raw=true",
        "description": "  \n ✅  ipa \n ✅ cài ipa game, App Hack IOS ( Cần ép chứng chỉ )\n ✅  Ko biết dùng ae có thể lên youtube tìm kiếm cách cài ipa cho ios ...",
        "download_url": "https://github.com/tiptipios/ios/raw/refs/heads/main/Feather2.0VH.ipa",
        "version": "2.0",
        "updated_at": "2024-05-16",
        "size": "10 Mb "
    },
    {
        "title": "Scarlet ",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0AAAH7PybQF5xDF8hJ9L9hb6hlxQrPtqxnA&s",
        "description": "  \n ✅  ipa \n ✅ cài ipa game, App Hack IOS ( Cần ép chứng chỉ )\n ✅  Ko biết dùng ae có thể lên youtube tìm kiếm cách cài ipa cho ios ...",
        "download_url": "https://github.com/tiptipios/ios/raw/refs/heads/main/Scarlet%20-%20%5Bv1.0%5D.ipa",
        "version": "1.0",
        "updated_at": "2024-05-16",
        "size": "15.6 Mb "
    },
    {
        "title": "Youtube ",
        "image": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Youtube_logo.png",
        "description": "✅ Không Quảng Cáo\n✅ Chạy Nền pip\n✅ Tải Nhạc, Video\n✅...",
        "download_url": "https://drive.google.com/file/d/14LJZx96twUQZ13-pUSPw_Y8sujze1MDB/view",
        "version": "20.06.3",
        "updated_at": "2025-05-18",
        "size": "114.31 Mb"
    },
    {
        "title": "MB Bank ",
        "version": "1.0",
        "image": "https://play-lh.googleusercontent.com/M9OvPTmGRRtq40m0WtVRC7v5Rc4bNxj_IliowQSOm-oi2bLmnxsQcgqO-6ajUIQ2f-U",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/v2.jpg",
        "description": "✅MB Bank  ✅thông báo biến động số dư",
        "download_url": "https://www.mediafire.com/file/051yruyig0twejt/MB_Bank_1.0_1720198244.ipa/file",
        "updated_at": "2025-05-18",
        "size": "200 kB"
    },
    {
        "title": "BIDV ",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR81rQxFc90U_k4kJBSZA8KDPia8CMNXCMt0Q&s",
        "description": "✅ BIDV  ✅thông báo biến động số dư",
        "download_url": "https://www.mediafire.com/file/2q1tqutuq3mxyjy/BIDV_1.0_1720198883.ipa/file",
        "version": "1.0",
        "updated_at": "2025-05-17",
        "size": "200 kB"
    },
    {
        "title": "TechcomBank",
        "version": "1.0",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6hl7VJJMke6d7HRN3uINhjpvKU1QlpMGpQg&s",
        "image-demo": "https://tiptipios.github.io/chanthuhoi/index/v2.jpg",
        "description": "✅ TechcomBank ✅ thông báo biến động số dư",
        "download_url": "https://www.mediafire.com/file/yy526bfr9iu8cvr/Techcombank_1.0_1720199446.ipa/file",
        "updated_at": "2025-05-15",
        "size": "200 kB"
    },
    {
        "title": "BeautyCam",
        "version": "12.5.00.",
        "image": "https://play-lh.googleusercontent.com/sNEP7rticbXWT4pTtJIDvgCAzQ62mV-A-ccPl4g9uwK-VEVzwOM623i71MO8gyLKlQ",
        "description": "✅Unlock Vip",
        "download_url": "https://drive.google.com/file/d/1Y5IW5wNkLTLtXRGMIuEWQJNHs5eLly_4/view",
        "updated_at": "2025-02-19",
        "size": "189.77 MB"
    },
    {
        "title": "Alight Motion",
        "image": "https://cdn.tgdd.vn/GameApp/2/244556/Screentshots/tai-alight-motion-ung-dung-chinh-sua-video-va-tao-do-244556-logo-30-06-2021.png",
        "description": "✅Unlock Vip  ( Tự unlock Vip khi login tk )",
        "download_url": "https://drive.google.com/file/d/1YcyZPz0xnqcBgRjK1aWofotbn4ywMswx/view?usp=drive_link",
        "version": "6.2.15",
        "updated_at": "2025-02-19",
        "size": "86 Mb"
    },
    {
        "title": "PicsArt",
        "image": "https://store-images.s-microsoft.com/image/apps.28704.9007199266243744.f4ca7a76-4e1c-4c9a-a3e8-7781669929be.cbfaf0e9-4ec2-4e6a-a2bc-18395dab2f0b?h=210",
        "description": "✅Unlock Vip",
        "download_url": "https://drive.google.com/file/d/1fMNWZIWyD_9MTKWztHr-MCjviB1eCdDV/view?usp=drive_link",
        "version": "27.2.5 ",
        "updated_at": "2025-02-19",
        "size": "189.77 MB"
    },
    {
        "title": "Lightroom",
        "version": "10.1.3",
        "image": "https://images-eds-ssl.xboxlive.com/image?url=4rt9.lXDC4H_93laV1_eHHFT949fUipzkiFOBH3fAiZZUCdYojwUyX2aTonS1aIwMrx6NUIsHfUHSLzjGJFxxneokBJ0GAZvX9IDejsY5F94WhKukbcI8XFM8KmGb.lbLpVI3EgOSEYn2ViFEi1GwpEGqsP0elfPItn0ZMgRnkY-&format=source",
        "description": "✅Unlock Vip ",
        "download_url": "https://drive.google.com/file/d/1o3VNvWzEjqSjqnL5edSeEBAcrvLQJQqN/view",
        "updated_at": "2025-02-15",
        "size": "176.83 MB"
    },
    {
        "title": "Facebook",
        "version": "499.0.0",
        "image": "https://store-images.s-microsoft.com/image/apps.37935.9007199266245907.b029bd80-381a-4869-854f-bac6f359c5c9.91f8693c-c75b-4050-a796-63e1314d18c9?h=210",
        "description": "\n ✅ Không có quảng cáo\n ✅ Wolf 2.1 tải video mọi nơi trên Facebook.\n ✅ FBmod tải video Story cho pb FB mới nhất.",
        "download_url": "https://drive.google.com/file/d/1hpqHshFRUHNkY2uvE2r6XplwcJ9_dxsh/view",
        "updated_at": "2025-02-15",
        "size": "161.09 MB"
    },
    {
        "title": "MoMo",
        "image": "https://cdn.glitch.global/4f755fb6-97e6-436a-9ae9-abac3097bb2d/52572d39-7303-4316-9bd8-d9110a51aefc.image.png?v=1682180415491%27",
        "description": "✅ Nạp Tiền  Ảo\n✅ Chuyển Tiền Ảo\n✅ đăng ký sđt Ảo Nhập Mã Full 0",
        "download_url": "https://3link.co/kIV4fIVGJ",
        "version": "4.1.14",
        "updated_at": "2024-03-24",
        "size": "100 Mb"
    },
    {
        "title": "Dylib PicsArt",
        "image": "https://store-images.s-microsoft.com/image/apps.28704.9007199266243744.f4ca7a76-4e1c-4c9a-a3e8-7781669929be.cbfaf0e9-4ec2-4e6a-a2bc-18395dab2f0b?h=210",
        "description": "✅Unlock Vip ✅Dylib: Tiêm 💉 Dylib vào game gốc bằng TrollFools ",
        "download_url": "https://drive.google.com/file/d/1PBOBdeCIekWQThQS7Druv-69kD_K3eXR/view?usp=drive_link",
        "version": "All version ",
        "updated_at": "2025-02-19",
        "size": "189.77 MB"
    },
    {
        "title": "Dylib Youtube Plus",
        "version": "0213",
        "image": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Youtube_logo.png",
        "description": "\n✅Dylib: Tiêm 💉 Dylib vào game gốc bằng TrollFools  \n✅ Không Quảng Cáo\n✅ Chạy Nền pip\n✅ Tải Nhạc, Video\n✅..",
        "download_url": "https://drive.google.com/file/d/1ql0zegmmAIfNLtBUXT7TMQ9YrffE_zpP/view?usp=drive_link",
        "updated_at": "2025-02-15",
        "size": "7.95 MB"
    },
    {
        "title": "B612 ",
        "image": "https://cdn.tgdd.vn/2020/03/GameApp/B612-200x200.jpg",
        "description": "✅ Unlock vip ",
        "download_url": "https://www.mediafire.com/file/jmyezlatck3ebc4/B612VIP.dylib/file",
        "version": "All ",
        "updated_at": "2024-03-24",
        "size": "1 Mb"
    },
    {
        "title": "BH Tiktok ",
        "image": "https://img.utdstc.com/icon/32d/af5/32daf5ad34af15eb8ea853325ec1838574e3a6d572c204950d42471cc2ceba94:200",
        "description": "✅ tải video ko logo ,nhạc ko quảng cáo , ... ",
        "download_url": "https://www.mediafire.com/file/q19ba16yugi7k32/BHTikTokPlus.zip/file",
        "version": "All ",
        "updated_at": "2024-03-24",
        "size": "1 Mb"
    },
    {
        "title": "Douyin  ",
        "image": "https://img.utdstc.com/icon/32d/af5/32daf5ad34af15eb8ea853325ec1838574e3a6d572c204950d42471cc2ceba94:200",
        "description": "✅ tải video ko logo ,nhạc ko quảng cáo , ... ",
        "download_url": "https://www.mediafire.com/file/8fc13zmhwe5bgau/Douyin_%25E6%258A%2596%25E9%259F%25B3.dylib/file",
        "version": "All ",
        "updated_at": "2024-03-24",
        "size": "1 Mb"
    },
    {
        "title": "Lightroom ",
        "image": "https://static.apkmody.com/play-lh.googleusercontent.com/ynzziGfmYSMe4TjtQ98tn0LSLnb3xdQJKdXM-foaH2Iv0-eBXJWkQEXejQjbIvXG0g",
        "description": "✅ tải video ko logo ,nhạc ko quảng cáo , ... ",
        "download_url": "https://www.mediafire.com/file/n8ckbszm2a6hit8/Lightroom.dylib/file",
        "version": "All ",
        "updated_at": "2024-03-24",
        "size": "1 Mb"
    },
    {
        "title": "FaceBook ",
        "image": "https://store-images.s-microsoft.com/image/apps.37935.9007199266245907.b029bd80-381a-4869-854f-bac6f359c5c9.91f8693c-c75b-4050-a796-63e1314d18c9?h=210",
        "description": "✅ wolf ✅ ko quảng cáo ,...  ",
        "download_url": "https://www.mediafire.com/file/66sf9ey858t2k56/Wolf_2.1.zip/file",
        "version": "All ",
        "updated_at": "2024-03-24",
        "size": "1 Mb"
    },
    {
        "title": "Dylib B612 ",
        "image": "https://cdn.tgdd.vn/2020/03/GameApp/B612-200x200.jpg",
        "description": " ✅Dylib: Tiêm 💉 Dylib vào game gốc bằng TrollFools  ✅ Unlock vip ",
        "download_url": "https://www.mediafire.com/file/jmyezlatck3ebc4/B612VIP.dylib/file",
        "version": "All ",
        "updated_at": "2024-03-24",
        "size": "1 Mb"
    },
    {
        "title": "Dylib BH Tiktok ",
        "image": "https://img.utdstc.com/icon/32d/af5/32daf5ad34af15eb8ea853325ec1838574e3a6d572c204950d42471cc2ceba94:200",
        "description": " ✅Dylib: Tiêm 💉 Dylib vào game gốc bằng TrollFools  ✅ tải video ko logo ,nhạc ko quảng cáo , ... ",
        "download_url": "https://www.mediafire.com/file/q19ba16yugi7k32/BHTikTokPlus.zip/file",
        "version": "All ",
        "updated_at": "2024-03-24",
        "size": "1 Mb"
    },
    {
        "title": "Dylib Douyin  ",
        "image": "https://img.utdstc.com/icon/32d/af5/32daf5ad34af15eb8ea853325ec1838574e3a6d572c204950d42471cc2ceba94:200",
        "description": " ✅Dylib: Tiêm 💉 Dylib vào game gốc bằng TrollFools  ✅ tải video ko logo ,nhạc ko quảng cáo , ... ",
        "download_url": "https://www.mediafire.com/file/8fc13zmhwe5bgau/Douyin_%25E6%258A%2596%25E9%259F%25B3.dylib/file",
        "version": "All ",
        "updated_at": "2024-03-24",
        "size": "1 Mb"
    },
    {
        "title": "Dylib Lightroom ",
        "image": "https://static.apkmody.com/play-lh.googleusercontent.com/ynzziGfmYSMe4TjtQ98tn0LSLnb3xdQJKdXM-foaH2Iv0-eBXJWkQEXejQjbIvXG0g",
        "description": " ✅Dylib: Tiêm 💉 Dylib vào game gốc bằng TrollFools  ✅ tải video ko logo ,nhạc ko quảng cáo , ... ",
        "download_url": "https://www.mediafire.com/file/n8ckbszm2a6hit8/Lightroom.dylib/file",
        "version": "All ",
        "updated_at": "2024-03-24",
        "size": "1 Mb"
    },
    {
        "title": "Dylib FaceBook ",
        "image": "https://store-images.s-microsoft.com/image/apps.37935.9007199266245907.b029bd80-381a-4869-854f-bac6f359c5c9.91f8693c-c75b-4050-a796-63e1314d18c9?h=210",
        "description": " ✅Dylib: Tiêm 💉 Dylib vào game gốc bằng TrollFools  ✅ wolf ✅ ko quảng cáo ,...  ",
        "download_url": "https://www.mediafire.com/file/66sf9ey858t2k56/Wolf_2.1.zip/file",
        "version": "All ",
        "updated_at": "2024-03-24",
        "size": "1 Mb"
    }
];

// ── FEATURED / YÊU THÍCH ────────────────────────────────────
const featured = [
    {
        "title": "Hungry Shark World",
        "version": "8.0.6",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5d/75/12/5d75120f-2cc5-b736-e6a9-40566e83661f/AppIcon-1x_U007emarketing-0-7-0-0-85-220-0.png/512x512bb.jpg",
        "size": "156.45 MB"
    },
    {
        "title": "Stick War: Legacy",
        "version": "2026.1.787",
        "image": "https://st.gamevui.vn/images/image/2024/08/24/stick-war-legacy-300.jpg",
        "size": "87.90 MB"
    },
    {
        "title": "Subway Surf",
        "version": "3.66.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a8/b6/e0/a8b6e04c-f6f4-d418-2e8d-1bdb519f510b/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/100x100bb.jpg",
        "size": "215.40 MB"
    },
    {
        "title": "Plants vs Zombie 2",
        "version": "13.3.1",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a9/3a/84/a93a84ba-0b13-bb39-92e3-a992928252d9/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/350x350bb.jpg",
        "size": "129.59 MB"
    },
    {
        "title": "Liên Quân Mobile",
        "image": "https://play-lh.googleusercontent.com/gU0rhVqaGc8l1rV_cwmopYrn1J97S1t1kddMu-QE42M4tmzupO44lyIhAlTXF7PbQ5wFk9j6n9uLZc1R9_HV=w480-h960-rw",
        "fake_downloads": 9999999
    },
    {
        "title": "Free Fire",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/1c/12/fa1c12d5-aa1c-f9ef-2bf4-33c15a87d5a2/AppIcon-1739965179-1x_U007emarketing-0-7-0-85-220-0.png/350x350bb.jpg",
        "fake_downloads": 9999998
    },
    {
        "title": "8 Ball Pool",
        "image": "https://play-lh.googleusercontent.com/bPz1guJ6FHF3oIOEy3KqwpaDDKO-hLRaZoyzmM8bLFLN8fWm6L0_EuUnkwv9iqPo3Ag",
        "fake_downloads": 9999997
    },
    {
        "title": "Bus Simulator : Ultimate",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/25/de/eb/25deeb2c-57c4-d612-36eb-c17f6957998a/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/350x350bb.jpg",
        "size": "1171.29 MB"
    },
    {
        "title": "GTA",
        "image": "https://chiaseacc.com/wp-content/uploads/2024/01/gta-san-andreas-definitive.jpg",
        "fake_downloads": 9999995
    },
    {
        "title": "The Spike",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/03/bd/ff/03bdff0f-b915-c3ff-c838-949a1a1eca14/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
        "fake_downloads": 9999996
    },
    {
        "title": "Soul Knight",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/50/08/d8/5008d8ba-d92d-a0fa-d9a3-1debf100ec6b/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
        "size": "511.68 MB"
    },
    {
        "title": "Shadow Fight 2",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/fc/f3/ce/fcf3ced6-cdbd-fd52-1716-d82532ed2534/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "fake_downloads": 984571
    },
    {
        "title": "CarX Street",
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/98/46/92/98469264-32f1-ce97-8c26-0963c092db4e/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/350x350bb.jpg",
        "size": "1104.66 MB"
    }
];

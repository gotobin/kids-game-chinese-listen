const maxCounts = {
    bow: 4,
    ball: 5,
    long: 3,
    cute: 4
};

function generateCandyList(prefix, count) {
    let list = [];
    for (let i = 1; i <= count; i++) {
        list.push(`${prefix}_${i}.png`);
    }
    return list;
}

const bowList = generateCandyList('candy_bow', maxCounts.bow);
const ballList = generateCandyList('candy_ball', maxCounts.ball);
const longList = generateCandyList('candy_long', maxCounts.long);
const cuteList = generateCandyList('candy_cute', maxCounts.cute);

const CANDY_CONFIG = {
    jarWidth: 200,
    jarHeight: 380,
    groundHeight: 40,
    scale: 0.05,         
    bodyWidth: 30,       
    bodyHeight: 30,      
    restitution: 0.9,    
    friction: 0.1,
    frictionStatic: 1.0, 
    gravityY: 1,
    maxCandies: 1000,
    
    maxCounts: maxCounts,

    // Active levels including Level 8
    //activeLevels: [1, 2, 3, 4, 5, 6, 7, 8],
    //activeLevels: [8],
    activeLevels: [1],
const maxCounts = {
    bow: 4,
    ball: 5,
    long: 3,
    cute: 4
};

function generateCandyList(prefix, count) {
    let list = [];
    for (let i = 1; i <= count; i++) {
        list.push(`${prefix}_${i}.png`);
    }
    return list;
}

const bowList = generateCandyList('candy_bow', maxCounts.bow);
const ballList = generateCandyList('candy_ball', maxCounts.ball);
const longList = generateCandyList('candy_long', maxCounts.long);
const cuteList = generateCandyList('candy_cute', maxCounts.cute);

const CANDY_CONFIG = {
    jarWidth: 200,
    jarHeight: 380,
    groundHeight: 40,
    scale: 0.05,         
    bodyWidth: 30,       
    bodyHeight: 30,      
    restitution: 0.9,    
    friction: 0.1,
    frictionStatic: 1.0, 
    gravityY: 1,
    maxCandies: 1000,
    
    maxCounts: maxCounts,

    // Active levels including Level 8
    //activeLevels: [1, 2, 3, 4, 5, 6, 7, 8],
    //activeLevels: [8],
    activeLevels: [1],


    candyGroups: {
        bow: bowList,
        ball: ballList,
        long: longList,
        cute: cuteList,
        bowball: [...bowList, ...ballList],
        mix: [...bowList, ...ballList, ...longList, ...cuteList]
    },

    levelConfig: {
        1: { group: 'mix', blindMode: false, maxDailyPlays: 3, name: 'Level 1' },
        2: { group: 'bowball', blindMode: false, maxDailyPlays: 3, name: 'Level 2' },
        3: { group: 'mix', blindMode: false, maxDailyPlays: 2, name: 'Level 3' },
        4: { group: 'cute', blindMode: false, maxDailyPlays: 3, name: 'Level 4' },
        5: { group: 'cute', blindMode: false, maxDailyPlays: 3, name: 'Level 5 (Book Reading)' },
        6: { group: 'mix', blindMode: false, maxDailyPlays: 10, name: 'Level 6 (聖經經文朗誦)' },
        7: { group: 'mix', blindMode: false, maxDailyPlays: 100, name: 'Level 7 (聽音辨識專注訓練)', bellCountPerSession: 15 },
        8: { group: 'mix', blindMode: false, maxDailyPlays: 10, name: 'Level 8 (Passage Recitation)' }
    }
};
    // 🎬 Local MP4 reward videos inside the reward_reel/ folder
    rewardVideos: [
        {
            title: "小短片 1",
            src: "reward_reel/reward_reel_01.mp4"
        },
        {
            title: "小短片 2",
            src: "reward_reel/reward_reel_02.mp4"
        },
        {
            title: "小短片 3",
            src: "reward_reel/reward_reel_03.mp4"
        },
        {
            title: "小短片 4",
            src: "reward_reel/reward_reel_04.mp4"
        },
        {
            title: "小短片 5",
            src: "reward_reel/reward_reel_05.mp4"
        }
    ],


    candyGroups: {
        bow: bowList,
        ball: ballList,
        long: longList,
        cute: cuteList,
        bowball: [...bowList, ...ballList],
        mix: [...bowList, ...ballList, ...longList, ...cuteList]
    },

    levelConfig: {
        1: { group: 'bow', blindMode: false, maxDailyPlays: 3, instagramReward: true,  name: 'Level 1' },
        2: { group: 'bowball', blindMode: false, maxDailyPlays: 3, instagramReward: false, name: 'Level 2' },
        3: { group: 'mix', blindMode: false, maxDailyPlays: 2, instagramReward: false, name: 'Level 3' },
        4: { group: 'cute', blindMode: false, maxDailyPlays: 3, instagramReward: false, name: 'Level 4' },
        5: { group: 'cute', blindMode: false, maxDailyPlays: 3, instagramReward: false, name: 'Level 5 (Book Reading)' },
        6: { group: 'mix', blindMode: false, maxDailyPlays: 10, instagramReward: false, name: 'Level 6 (聖經經文朗誦)' },
        7: { group: 'mix', blindMode: false, maxDailyPlays: 100, instagramReward: false, name: 'Level 7 (聽音辨識專注訓練)', bellCountPerSession: 15 },
        8: { group: 'mix', blindMode: false, maxDailyPlays: 10, instagramReward: false, name: 'Level 8 (Passage Recitation)' }
    }
};
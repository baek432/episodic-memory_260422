/**
 * Episodic Memory Task
 * Logic for Encoding and Testing (Where -> What -> When)
 */

document.addEventListener('DOMContentLoaded', () => {
    const app = {
        state: {
            phase: 'start', // start, encoding, testing, result
            currentSubPhase: 0,
            trials: [],
            currentQuestionIndex: 0,
            responses: [],
            score: 0,
            totalQuestions: 0,
            selectedOption: 1,
            opt2WhatSelected: [],
            opt2MatchStep: 0,
            q2MatchStep: 0,
            q2MatchStepAttempts: 0,
            whenStep: 0,
            whenAttempts: 0,
            correctWhenIds: [],
            opt3Step: 0,
            opt3Difficulty: null,
            puzzleResults: Array(8).fill(false)
        },

        ordinals: ["첫 번째", "두 번째", "세 번째", "네 번째", "다섯 번째", "여섯 번째", "일곱 번째", "여덟 번째", "아홉 번째", "열 번째"],

        configs: {
            ep5: {
                environments: [
                    { id: '1_hall', name: '현장 복도', bg: 'assets/ep8/where/1_hall.png', objIds: ['1_hall_police_re'], removeBg: 'assets/ep8/where/1_hall.png' },
                    { id: '2_parkingLot', name: '건물 주차장', bg: 'assets/ep8/where/2_parkingLot.png', objIds: ['2_parkingLot_Manhole', '2_parkingLot_Car', '2_parkingLot_Sign'], removeBg: 'assets/ep8/where/2_parkingLot.png' },
                    { id: '2_car', name: '주차된 차 안', bg: 'assets/ep8/where/2_parkingLot_Car.png', objIds: ['2_car_booster', '2_car_remoteController'], removeBg: 'assets/ep8/where/2_parkingLot_Car.png' },
                    { id: '3_breeding_entrance', name: '사육실 건물 입구', bg: 'assets/ep8/where/3_turker_breedingRoom.png', objIds: ['3_turkerBreedingRoomFloor'], removeBg: 'assets/ep8/where/3_turker_breedingRoom.png' },
                    { id: '4_chemistry', name: '실험실 건물 - 화학실', bg: 'assets/ep8/where/4_turker_experimentalRoom_1_chemistry.png', objIds: ['4_money'], removeBg: 'assets/ep8/where/4_turker_experimentalRoom_1_chemistry.png' },
                    { id: '5_dogRoom', name: '실험실 건물 - Dog Room', bg: 'assets/ep8/where/5_turker_experimentalRoom_2_dogRoom.png', objIds: ['5_dog'], removeBg: 'assets/ep8/where/5_turker_experimentalRoom_2_dogRoom.png' },
                    { id: '7_bossRoom', name: '본관 - 대표실', bg: 'assets/ep8/where/7_turker_mainBuilding_bossRoom.png', objIds: ['7_gun', '7_amulet'], removeBg: 'assets/ep8/where/7_turker_mainBuilding_bossRoom.png' }
                ],
                backgroundOptions: [
                    { id: '1_hall', img: 'assets/ep8/where/1_hall.png', isVisited: true },
                    { id: '2_parkingLot', img: 'assets/ep8/where/2_parkingLot.png', isVisited: true },
                    { id: '8_inside', img: 'assets/ep8/where/8_turker_breedingRoom_distractor.png', isVisited: false },
                    { id: '4_chemistry', img: 'assets/ep8/where/4_turker_experimentalRoom_1_chemistry.png', isVisited: true }
                ],
                objects: [
                    { id: '1_hall_police_re', name: '경찰 로봇', img: 'assets/ep8/what/3d_object/remove_bg/1_hall_police_re.png', isCorrect: true },
                    { id: '2_parkingLot_Manhole', name: '맨홀', img: 'assets/ep8/what/3d_object/remove_bg/2_parkingLot_Manhole.png', isCorrect: true },
                    { id: '2_parkingLot_Car', name: '사이버 자동차', img: 'assets/ep8/what/3d_object/remove_bg/2_parkingLot_Car.png', isCorrect: true },
                    { id: '2_car_remoteController', name: '리모컨', img: 'assets/ep8/what/3d_object/remove_bg/2_car_remoteController.png', isCorrect: true },
                    { id: '3_turkerBreedingRoomFloor', name: '층수 표지판', img: 'assets/ep8/what/3d_object/remove_bg/3_turkerBreedingRoomFloor.png', isCorrect: true },
                    { id: '4_money', name: '돈뭉치', img: 'assets/ep8/what/3d_object/remove_bg/4_turker_experimentalRoom_1_chemistry_money.png', isCorrect: true },
                    { id: '5_dog', name: '로봇 개', img: 'assets/ep8/what/3d_object/remove_bg/5_turker_experimentalRoom_2_dogRoom_dog.png', isCorrect: true },
                    { id: '7_gun', name: '권총', img: 'assets/ep8/what/3d_object/remove_bg/7_turker_mainBuilding_bossRoom_gun.png', isCorrect: true },
                    { id: '2_car_booster', name: '부스터 버튼', img: 'assets/ep8/what/3d_object/remove_bg/2_car_booster.png', isCorrect: true },
                    { id: '7_amulet', name: '부적', img: 'assets/ep8/what/3d_object/remove_bg/7_turker_mainBuilding_bossRoom_amulet.png', isCorrect: true },
                    { id: '2_parkingLot_Sign', name: '주차 표지판', img: 'assets/ep8/what/3d_object/remove_bg/2_parkingLot_Sign.png', isCorrect: true },
                    { id: 'id_card_distractor', name: '출입증', img: 'assets/ep8/what/3d_object/remove_bg/id_card_distractor.png', isCorrect: false }
                ],
                whenSequence: [
                    { id: 'when_hall', name: '현장 복도', img: 'assets/ep8/when/1_hall_police.png' },
                    { id: 'when_lot', name: '건물 주차장', img: 'assets/ep8/when/2_parkingLot.png' },
                    { id: 'when_breeding', name: '사육실 건물', img: 'assets/ep8/when/3_turker_breedingRoom.png' },
                    { id: 'when_exp', name: '실험실 중앙', img: 'assets/ep8/when/3_turker_experimentalRoom.png' },
                    { id: 'when_chem', name: '화학실', img: 'assets/ep8/when/4_turker_experimentalRoom_1_chemistryRoom.png' },
                    { id: 'when_dog', name: 'Dog Room', img: 'assets/ep8/when/5_turker_experimentalRoom_2_dogRoom.png' },
                    { id: 'when_main', name: '본관 건물', img: 'assets/ep8/when/6_turker_mainBuilding.png' },
                    { id: 'when_boss', name: '대표실', img: 'assets/ep8/when/7_turker_mainBuilding_bossRoom.png' }
                ],
                whenHint: "오늘 우리가 이동했던 장소들을 시간 순서대로 하나씩 떠올려 볼까요?",
                actionSequence: [
                    { id: 'act_1', text: '간수로부터 도망치기' },
                    { id: 'act_2', text: '맨홀 뚜껑으로 탈출하기' },
                    { id: 'act_3', text: '폭발음 듣기' }
                ],
                actionHint: "도망치고, 탈출하고, 폭발음이 들렸던 사건의 순서를 기억해 보세요.",
                whereHintQ1: "주차장을 빠져나갈 때 입구 간판에 적혀 있던 이름을 한번 떠올려 보세요.",
                whereHintQ2: "우리가 방문하지 않은 낯선 장소를 한번 골라볼까요?",
                opt3: {
                    hard: {
                        where: {
                            question: "오늘 가지 않은 곳은 어디일까요?",
                            options: ['감옥 내부 복도', '주차장', '사육동 내부', '실험동 내부', '대표실 내부'],
                            answer: '사육동 내부',
                            hint: "이전에 우리가 이미 방문했던 익숙한 장소가 여러 개 섞여 있어요. 아직 가보지 않은 낯선 장소를 찾아볼까요?"
                        },
                        when: [
                            { type: 'order', question: "오늘 방문한 순서는 어떻게 되나요?", options: ['감옥 내부 복도', '주차장', '실험동 내부', '대표실 내부'], imgs: ['assets/ep8/when/1_hall_police.png', 'assets/ep8/when/2_parkingLot.png', 'assets/ep8/when/3_turker_experimentalRoom.png', 'assets/ep8/when/7_turker_mainBuilding_bossRoom.png'], ids: ['when_hall', 'when_lot', 'when_exp', 'when_boss'], hint: "우리가 이동했던 장소들을 시간의 흐름에 따라 차례대로 나열해 보세요." },
                            { type: 'text', question: "주차장에서 자동차를 타고 어디로 갔나요?", options: ['터커 생명 연구소', '집'], answer: '터커 생명 연구소', hint: "주차장을 빠져나갈 때 보았던 건물의 이름을 떠올려 보세요." },
                            { type: 'image', question: "실험동에 들어간 후, 가장 먼저 방문한 방은 어디인가요?", options: [{id: 'chem', img: 'assets/ep8/where/4_turker_experimentalRoom_1_chemistry.png'}, {id: 'dog', img: 'assets/ep8/where/5_turker_experimentalRoom_2_dogRoom.png'}], answer: 'chem', hint: "화학 약품이 가득했던 방이 어느 곳인지 기억하시나요?" },
                            { type: 'order', question: "방문을 다 마쳤습니다. 그렇다면 오늘 겪은 행위(사건)의 순서는 어떻게 되나요?", options: ['간수로부터 도망치기', '맨홀 뚜껑으로 탈출하기', '제트부스터 버튼 누르기', '폭발음 듣기'], ids: ['act_1', 'act_2', 'act_3', 'act_4'], hint: "도망치고, 탈출하고, 폭발음이 들렸던 당시의 상황을 순서대로 되짚어 보세요." }
                        ],
                        what: [
                            { question: "주차장에서 무엇을 찾았나요?", location: '2_parkingLot', answer: '2_parkingLot_Manhole', hint: "바닥에 있던 둥근 모양의 물건을 떠올려 보세요." },
                            { question: "화학실에서 무엇을 찾았나요?", location: '4_chemistry', answer: '4_money', hint: "책상 위에 놓여 있던 귀중한 물건을 기억하시나요?" },
                            { question: "해당 장소에서 무엇을 찾았나요?", location: '7_bossRoom', answer: '7_gun', hint: "금고 근처에서 발견한 위험한 물건이 무엇이었나요?" }
                        ]
                    },
                    easy: {
                        where: {
                            question: "오늘 가지 않은 곳은 어디일까요?",
                            options: ['어두운 주차장', '약품이 있는 실험동', '나무가 있는 폐가'],
                            answer: '나무가 있는 폐가',
                            hint: "오래전에 방문했던 장소가 보기에 섞여 있어요."
                        },
                            when: [
                                { type: 'text', question: "주차장에서 차를 탄 주인공의 목적지는 어디였나요?", options: ['터커 생명 연구소', '신호등이 있는 교차로'], answer: '터커 생명 연구소', hint: "주차장 간판에 적혀 있던 곳이에요." },
                                { type: 'image', question: "연구소 도착 후, 처음으로 들어간 건물은 어디였나요?", options: [{id: 'exp', img: 'assets/ep8/where/3_turker_experimentalRoom.png'}, {id: 'main', img: 'assets/ep8/where/6_turker_mainBuilding.png'}], answer: 'exp', hint: "'화학실'이 있었던 건물이에요." },
                                { type: 'text', question: "오늘 있었던 일 중, 가장 마지막 사건은 무엇인가요?", options: ['맨홀 뚜껑으로 탈출하기', '제트부스터 버튼 누르기', '폭발음 듣기'], answer: '폭발음 듣기', hint: "대표실에서 있었던 상황이에요." }
                            ],
                        what: [
                            { question: "해당 장소에서 무엇을 찾았나요?", location: '7_bossRoom', options: ['7_gun', '7_amulet', '2_car_booster'], hint: "대표실 벽면에 붙어있던 물건이에요." }, // Correct: gun, amulet
                            { question: "화학실에서 무엇을 찾았나요?", location: '4_chemistry', options: ['4_money', '2_car_remoteController', '7_amulet'], hint: "화학실 책상 위에 있었던 물건이에요." }, // Correct: money
                            { question: "해당 장소에서 무엇을 찾았나요?", location: '5_dogRoom', options: ['5_dog', '7_amulet', '2_car_booster'], hint: "시끄러운 소리를 내던 대상이 있었어요" }, // Correct: dog
                            { question: "감옥 내부 복도에서 무엇을 찾았나요?", location: '1_hall', options: ['1_hall_police_re', '2_parkingLot_Manhole', '7_gun'], hint: "복도에서 피해야 했던 대상이 있었어요" } // Correct: police
                        ]
                    }
                },
                questionFlow: ['where', 'what', 'when']
            },
            ep8: {
                environments: [
                    { id: 't1', name: '전갈 장소', bg: 'assets/training/1_scorpion_training_re.png', objId: 'scorpion', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/1_scorpion_remove_re.jpg' },
                    { id: 't2', name: '나뭇가지 장소', bg: 'assets/training/2_branch_training.png', objId: 'branch', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/2_branch_remove_re.jpg' },
                    { id: 't3', name: '나침반 장소', bg: 'assets/training/3_compass_training.png', objId: 'compass', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/3_compass_remove_re.jpg' },
                    { id: 't4', name: '뱀 장소', bg: 'assets/training/4_snake_training.png', objId: 'snake', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/4_snake_remove_re.jpg' },
                    { id: 't5', name: '우물 장소', bg: 'assets/training/5_well_training_re.png', objId: 'well', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/5_well_remove_re.jpg' },
                    { id: 't6', name: '선인장 장소', bg: 'assets/training/6_cactus_training.png', objId: 'cactus', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/6_cactus_remove_re.jpg' },
                    { id: 't7', name: '항아리 장소', bg: 'assets/training/7_vase_training.png', objId: 'vase', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/7_vase_remove_re.jpg' }
                ],
                backgroundOptions: [
                    { id: 'bg1', img: 'assets/backgrounds/1_bg.png', isVisited: true },
                    { id: 'bg2', img: 'assets/backgrounds/2_bg.png', isVisited: true },
                    { id: 'bg3', img: 'assets/backgrounds/3_bg.png', isVisited: true },
                    { id: 'bg4', img: 'assets/backgrounds/4_bg.png', isVisited: false }
                ],
                objects: [
                    { id: 'scorpion', name: '전갈', img: 'assets/objects/remove_bg/scorpion.png', isCorrect: true },
                    { id: 'branch', name: '나뭇가지', img: 'assets/objects/remove_bg/branch.png', isCorrect: true },
                    { id: 'compass', name: '나침반', img: 'assets/objects/remove_bg/compass.png', isCorrect: true },
                    { id: 'snake', name: '뱀', img: 'assets/objects/remove_bg/snake.png', isCorrect: true },
                    { id: 'well', name: '우물', img: 'assets/objects/remove_bg/well.png', isCorrect: true },
                    { id: 'cactus', name: '선인장', img: 'assets/objects/remove_bg/cactus.png', isCorrect: true },
                    { id: 'vase', name: '항아리', img: 'assets/objects/remove_bg/vase.png', isCorrect: true },
                    { id: 'backpack', name: '배낭', img: 'assets/objects/remove_bg/backpack.png', isCorrect: false },
                    { id: 'binoculars', name: '망원경', img: 'assets/objects/remove_bg/binoculars.png', isCorrect: false },
                    { id: 'map', name: '지도', img: 'assets/objects/remove_bg/map.png', isCorrect: false }
                ],
                questionFlow: ['where', 'what', 'when']
            }
        },
        config: {},

        init() {
            this.screenContainer = document.getElementById('screen-container');
            this.nextBtn = document.getElementById('next-btn');
            this.progressBar = document.getElementById('progress-bar');
            this.taskTitle = document.getElementById('task-title');

            this.nextBtn.addEventListener('click', () => this.handleNext());
            this.renderPreparationIntro();
        },

        renderPreparationIntro() {
            this.state.phase = 'prep';
            this.screenContainer.innerHTML = `
                <div class="prep-container">
                    <div class="prep-card">
                        <h1 class="prep-title">지금부터 오늘의 이야기가 시작됩니다.</h1>
                        <p class="prep-subtitle">
                            어디서, 언제, 어떤 물건을 보았는지,<br>
                            그리고 어떤 일이 일어났는지에 집중해서 기억해 주세요.
                        </p>
                        
                        <div class="prep-grid">
                            <div class="prep-item">
                                <span class="prep-label">장소</span>
                                <span class="prep-desc">방문한 장소</span>
                            </div>
                            <div class="prep-item">
                                <span class="prep-label">시간 순서</span>
                                <span class="prep-desc">일어난 순서</span>
                            </div>
                            <div class="prep-item">
                                <span class="prep-label">물건</span>
                                <span class="prep-desc">주변의 사물</span>
                            </div>
                            <div class="prep-item">
                                <span class="prep-label">발생한 사건</span>
                                <span class="prep-desc">일어난 행위</span>
                            </div>
                        </div>

                        <button id="prep-continue-btn" class="prep-btn">이야기 시작하기</button>
                    </div>
                </div>
            `;

            document.getElementById('prep-continue-btn').addEventListener('click', () => {
                this.renderStartScreen();
            });
        },

        renderStartScreen() {
            this.state.phase = 'start';
            this.screenContainer.innerHTML = `
                <div class="intro-container fade-in">
                    <div class="intro-puzzle-icon"></div>
                    <h1 class="intro-title title-glint" id="intro-title-main">기억 퍼즐 조각 맞추기</h1>
                    <p class="intro-subtitle">장소, 시간, 물건, 사건의 조각들을 하나씩 맞춰 보세요.</p>
                    
                    <div class="intro-btn-group">
                        <button id="start-btn" class="primary-btn">훈련 시작하기</button>
                        <button id="tutorial-btn" class="secondary-btn">튜토리얼</button>
                    </div>
                </div>
            `;

            // Start Btn -> Skip Prologue, go Direct to Transition
            document.getElementById('start-btn').addEventListener('click', () => {
                this.showTransition(() => {
                    this.setupTask('ep5');
                    this.state.selectedOption = 3;
                    this.state.opt3Difficulty = 'easy';
                    this.startTesting();
                });
            });

            document.getElementById('tutorial-btn').addEventListener('click', () => {
                this.showTutorialModal();
            });

            // Secret Menu Logic (5 Clicks)
            let clickCount = 0;
            const title = document.getElementById('intro-title-main');
            title.addEventListener('click', () => {
                clickCount++;
                
                // Visual Feedback: Glint
                title.classList.add('glint-active');
                setTimeout(() => title.classList.remove('glint-active'), 500);

                if (clickCount >= 5) {
                    // Success Feedback: Sparkle
                    title.classList.add('title-success-sparkle');
                    setTimeout(() => {
                        this.renderEpisodeSelect();
                    }, 600);
                }
            });
        },

        showTutorialModal() {
            const tutorialContent = `
                <div class="modal-overlay" id="tutorial-overlay">
                    <div class="modal-content glass-modal">
                        <h2 class="modal-title">훈련 방법 안내</h2>
                        <div class="modal-img-container">
                            <div class="intro-puzzle-icon" style="margin: 0 auto 20px; animation: none; transform: scale(0.8);"></div>
                        </div>
                        <p class="modal-text" style="color: #cbd5e1; line-height: 1.6; margin-bottom: 30px; word-break: keep-all;">
                            에피소드 속의 <strong>장소, 물건, 사건의 순서</strong>를 기억하여 퍼즐을 맞추는 훈련입니다.<br><br>
                            화면에 나타나는 선택지 중 정답이라고 생각되는 것을 클릭해 보세요!
                        </p>
                        <button id="close-tutorial" class="modal-btn">확인</button>
                    </div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', tutorialContent);
            document.getElementById('close-tutorial').addEventListener('click', () => {
                document.getElementById('tutorial-overlay').remove();
            });
        },

        renderEpisodeSelect() {
            this.state.phase = 'episode-selection';
            this.updateProgress(25);
            this.taskTitle.innerText = "에피소드 선택";
            this.nextBtn.classList.add('hidden');

            this.screenContainer.innerHTML = `
                <div class="option-select-screen fade-in">
                    <h2 class="question-text" style="font-size: 2rem; margin-bottom: 40px;">플레이할 에피소드를 선택해 주세요</h2>
                    <div class="options-grid">
                        <div class="option-card episode-card" id="ep-5">
                            <div class="episode-icon">5</div>
                            <h3>에피소드 5</h3>
                        </div>
                        <div class="option-card episode-card" id="ep-8">
                            <div class="episode-icon">8</div>
                            <h3>에피소드 8</h3>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('ep-5').addEventListener('click', () => {
                this.setupTask('ep5');
                this.renderEp5Prologue();
            });

            document.getElementById('ep-8').addEventListener('click', () => {
                this.setupTask('ep8');
                this.renderOptionSelect();
            });
        },

        setupTask(episodeKey) {
            this.config = this.configs[episodeKey];
            // Task is now fixed based on the selected episode
            this.state.trials = this.config.environments.map((env, index) => {
                const targetObjs = env.objIds 
                    ? this.config.objects.filter(o => env.objIds.includes(o.id))
                    : [this.config.objects.find(o => o.id === env.objId)];
                
                return {
                    env: env,
                    obj: targetObjs[0], // Primary object
                    objs: targetObjs,   // All discovered objects
                    visitOrder: index + 1
                };
            });
            
            this.state.totalQuestions = this.config.questionFlow.length;
            this.state.score = 0;
            this.state.currentQuestionIndex = 0;
            this.state.q1Attempts = 0; 
            this.state.q2Attempts = 0; 
            this.state.q2Selected = [];
            this.state.q2MatchStep = 0;
            this.state.q2MatchStepAttempts = 0;
            this.state.opt2MatchStep = 0;
            this.state.opt2WhatAttempts = 0;
            this.state.opt2WhereStepAttempts = 0;
            this.state.opt2WhereSelected = [];
            this.state.whenStep = 0;
            this.state.correctWhenIds = [];
            this.state.q2MatchOrder = [];
            this.state.opt2MatchOrder = [];
            this.state.opt3WhereAttempts = 0;
            this.state.opt3WhenOrderAttempts = 0;
            this.state.opt3WhatAttempts = 0;
            this.state.opt3WhatSelected = [];
            this.state.opt3Bridges = { where: false, when: false, what: false };
            this.state.whereStep = 0;
            this.state.opt3WhenAttempts = 0;
            this.state.actionStepAttempts = 0; 
            this.state.whenAttempts = 0;
            this.state.q1Attempts = 0;
            this.state.q2MatchStepAttempts = 0;
            this.state.opt2WhatAttempts = 0;
            this.state.opt2WhereStepAttempts = 0;
            this.state.opt3WhereAttempts = 0;
            this.state.opt3WhenOrderAttempts = 0;
            this.state.opt3WhatAttempts = 0;
            this.state.puzzleResults = Array(8).fill(false);
        },

        updateProgress(percent) {
            this.progressBar.style.width = `${percent}%`;
        },

        renderEp5Prologue() {
            this.state.phase = 'prologue';
            this.taskTitle.innerText = "프롤로그";
            this.nextBtn.classList.add('hidden');

            this.screenContainer.innerHTML = `
                <div class="prologue-container fade-in">
                    <div class="intro-puzzle-icon" style="animation: floatIcon 4s ease-in-out infinite;"></div>
                    <h1 class="prologue-title">잃어버린 기억의 조각</h1>
                    <button id="prologue-btn" class="prologue-btn">기억 퍼즐 조각 맞추기</button>
                </div>
            `;

            document.getElementById('prologue-btn').addEventListener('click', () => {
                // Show Transition before starting
                this.showTransition(() => {
                    this.setupTask('ep5');
                    this.state.selectedOption = 3;
                    this.state.opt3Difficulty = 'easy';
                    this.startTesting();
                });
            });
        },

        showTransition(callback) {
            const overlayHtml = `
                <div class="transition-overlay" id="trans-overlay">
                    <div class="transition-puzzle rotate-expand"></div>
                    <div class="transition-text">오늘 있었던 사건들을 잠시 떠올려 보세요</div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', overlayHtml);
            const overlay = document.getElementById('trans-overlay');
            
            // Active after insertion
            requestAnimationFrame(() => overlay.classList.add('active'));

            // Duration match (1.8s in CSS)
            setTimeout(() => {
                overlay.classList.remove('active');
                setTimeout(() => {
                    overlay.remove();
                    if (callback) callback();
                }, 500);
            }, 1800);
        },

        // --- CUSTOM MODAL SYSTEM ---
        showCustomModal(config) {
            const overlay = document.createElement('div');
            overlay.className = 'modal-overlay fade-in';
            
            const isWide = (config.img || (config.images && config.images.length > 0));
            
            let imageContent = '';
            if (config.img) {
                imageContent = `<img src="${config.img}" class="modal-img" style="${config.img.includes('training') ? 'height: 400px;' : ''}">`;
            } else if (config.images && config.images.length > 0) {
                imageContent = `
                    <div class="modal-img-grid">
                        ${config.images.map(img => `
                            <div class="modal-grid-item">
                                <img src="${img.path}">
                                <span>${img.name}</span>
                            </div>
                        `).join('')}
                    </div>
                `;
            }

            overlay.innerHTML = `
                <div class="modal-content" style="${isWide ? 'max-width: 800px;' : 'max-width: 500px;'}">
                    <h2 class="modal-title">${config.title}</h2>
                    ${config.msg ? `<p class="modal-msg" style="font-size: 1.1rem; line-height: 1.6; margin: 20px 0; color: #e2e8f0; word-break: keep-all;">${config.msg}</p>` : ''}
                    ${imageContent}
                    <button class="modal-btn">${config.btnText}</button>
                </div>
            `;
            document.body.appendChild(overlay);

            overlay.querySelector('.modal-btn').addEventListener('click', () => {
                overlay.remove();
                if (config.callback) config.callback();
            });
        },

        // --- ENCODING PHASE ---
        startEncoding() {
            this.state.phase = 'encoding';
            this.state.currentSubPhase = 0;
            this.showEncodingStep();
        },

        showEncodingStep() {
            const trial = this.state.trials[this.state.currentSubPhase];
            if (!trial) {
                // Encoding finished, move directly to testing in the new flow
                this.startTesting();
                return;
            }

            this.updateProgress((this.state.currentSubPhase / this.state.trials.length) * 50);
            this.taskTitle.innerText = `${trial.visitOrder}번째 장소: ${trial.env.name}`;

            this.screenContainer.innerHTML = `
                <div class="encoding-screen fade-in">
                    <div class="place-display" style="
                        width: 900px; height: 500px; 
                        background-image: url('${trial.env.bg}');
                        background-size: cover;
                        background-position: center;
                        border-radius: 24px;
                        box-shadow: 0 15px 35px rgba(0,0,0,0.4);
                        position: relative;
                        overflow: hidden;
                        border: 2px solid rgba(255,255,255,0.1);
                    ">
                        <!-- Object Discovery Overlay -->
                        <div class="object-discovery-container slide-up">
                            ${trial.objs.map(obj => `
                                <div class="object-discovery-card-mini">
                                    <div class="obj-thumbnail-mini">
                                        <img src="${obj.img}" alt="${obj.name}">
                                    </div>
                                    <div class="obj-info-mini">
                                        <span class="label">발견</span>
                                        <h3 class="obj-name-mini">${obj.name}</h3>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;

            this.nextBtn.classList.remove('hidden');
            this.nextBtn.innerText = this.state.currentSubPhase === this.state.trials.length - 1 ? "방문 완료" : "다음 장소로";
        },
        renderOptionSelect() {
            this.state.phase = 'option-selection';
            this.updateProgress(50);
            this.taskTitle.innerText = "훈련 설정";
            this.nextBtn.classList.add('hidden');

            this.screenContainer.innerHTML = `
                <div class="option-select-screen fade-in">
                    <h2 class="question-text">질문 순서 및 모드를 선택해 주세요</h2>
                    <div class="options-grid">
                        <div class="option-card" id="opt-1">
                            <h3>옵션 1</h3>
                            <p>어디서 ➔ 무엇을 ➔ 언제</p>
                        </div>
                        <div class="option-card" id="opt-2">
                            <h3>옵션 2</h3>
                            <p>무엇을 ➔ 어디서 ➔ 언제</p>
                        </div>
                        <div class="option-card" id="opt-3">
                            <h3>옵션 3</h3>
                            <p>어디서 ➔ 언제 ➔ 무엇을</p>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('opt-1').addEventListener('click', () => {
                this.state.selectedOption = 1;
                this.config.questionFlow = ['where', 'what', 'when'];
                if (this.config === this.configs.ep5) {
                    this.state.q2MatchOrder = [0, 1, 4].sort(() => Math.random() - 0.5);
                    this.state.opt1WhenSequence = [
                        this.configs.ep5.whenSequence[0],
                        this.configs.ep5.whenSequence[1],
                        this.configs.ep5.whenSequence[5],
                        this.configs.ep5.whenSequence[7]
                    ];
                } else {
                    this.state.q2MatchOrder = [0, 1, 2, 3, 4, 5, 6].sort(() => Math.random() - 0.5);
                }
                this.startTesting();
            });

            document.getElementById('opt-2').addEventListener('click', () => {
                this.state.selectedOption = 2;
                this.config.questionFlow = ['what', 'where_opt2', 'where', 'when', 'action_order'];
                if (this.config === this.configs.ep5) {
                    this.state.opt2MatchOrder = [1, 4]; // Parking (1), Chemistry (4)
                    this.state.opt2WhenSequence = [
                        this.configs.ep5.whenSequence[0],
                        this.configs.ep5.whenSequence[1],
                        this.configs.ep5.whenSequence[5],
                        this.configs.ep5.whenSequence[7]
                    ];
                } else {
                    this.state.opt2MatchOrder = [0, 1, 2, 3, 4, 5, 6].sort(() => Math.random() - 0.5);
                }
                this.state.opt2MatchStep = 0;
                this.state.opt2Step = 0;
                this.state.opt2WhatAttempts = 0;
                this.state.whereStep = 0; 
                this.state.whenStep = 0;
                this.state.actionStep = 0;
                this.state.correctActionIds = [];
                this.startTesting();
            });

            document.getElementById('opt-3').addEventListener('click', () => {
                this.state.selectedOption = 3;
                this.renderDifficultySelect();
            });
        },

        renderDifficultySelect() {
            this.state.phase = 'difficulty-selection';
            this.taskTitle.innerText = "난이도 선택";
            this.nextBtn.classList.add('hidden');

            this.screenContainer.innerHTML = `
                <div class="option-select-screen fade-in">
                    <h2 class="question-text">옵션 3의 난이도를 선택해 주세요</h2>
                    <div class="options-grid">
                        <div class="option-card" id="diff-easy">
                            <h3>쉬움</h3>
                        </div>
                        <div class="option-card" id="diff-hard">
                            <h3>어려움</h3>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('diff-easy').addEventListener('click', () => {
                this.state.opt3Difficulty = 'easy';
                this.startTesting();
            });

            document.getElementById('diff-hard').addEventListener('click', () => {
                this.state.opt3Difficulty = 'hard';
                this.startTesting();
            });
        },

        getEnvPosition(id) {
            // Simplified since we now have separate background files
            return 'center';
        },

        // --- TESTING PHASE ---
        startTesting() {
            this.state.phase = 'testing';
            this.state.currentQuestionIndex = 0;
            this.showQuestion();
        },

        showQuestion() {
            if (this.state.selectedOption === 3) {
                this.handleOpt3Flow();
                return;
            }

            const questionType = this.config.questionFlow[this.state.currentQuestionIndex];
            this.updateProgress(50 + (this.state.currentQuestionIndex / this.state.totalQuestions) * 50);
            
            if (this.state.selectedOption === 2) {
                if (questionType === 'what') this.renderOpt2What();
                else if (questionType === 'where_opt2') this.renderOpt2Where();
                else if (questionType === 'where') this.renderWhereQuestion();
                else if (questionType === 'when') this.renderWhenQuestion();
                else if (questionType === 'action_order') this.renderActionOrderQuestion();
                return;
            }

            if (questionType === 'where') this.renderWhereQuestion();
            else if (questionType === 'what') this.renderWhatQuestion();
            else if (questionType === 'when') this.renderWhenQuestion();
            else this.showResults();
        },

        handleOpt3Flow() {
            const config = this.config.opt3[this.state.opt3Difficulty];
            const whenLen = config.when.length;
            const whatLen = config.what.length;

            this.updateProgress(50 + (this.state.opt3Step * 4));
            
            if (this.state.opt3Difficulty === 'hard') {
                if (this.state.opt3Step === 0) {
                    this.renderOpt3When(1); // Old Q3 -> New Q1 (Lot to Lab Text)
                } else if (this.state.opt3Step === 1) {
                    this.renderOpt3Where(); // Old Q1 -> New Q2 (Where)
                } else if (this.state.opt3Step === 2) {
                    this.renderOpt3When(0); // Old Q2 -> New Q3 (Order)
                } else if (this.state.opt3Step >= 3 && this.state.opt3Step <= whenLen) {
                    this.renderOpt3When(this.state.opt3Step - 1); 
                } else if (this.state.opt3Step > whenLen && this.state.opt3Step <= whenLen + whatLen) {
                    this.renderOpt3What(this.state.opt3Step - whenLen - 1);
                } else {
                    this.showResults();
                }
            } else {
                // Easy mode grouping: Q1,Q2 (Where), Q3,Q4 (When), Q5-Q8 (What)
                if (this.state.opt3Step === 0 && !this.state.opt3Bridges.where) {
                    this.renderOpt3Bridge('where');
                    return;
                }
                if (this.state.opt3Step === 2 && !this.state.opt3Bridges.when) {
                    this.renderOpt3Bridge('when');
                    return;
                }
                if (this.state.opt3Step === 4 && !this.state.opt3Bridges.what) {
                    this.renderOpt3Bridge('what');
                    return;
                }

                if (this.state.opt3Step === 0) {
                    this.renderOpt3Where();
                } else if (this.state.opt3Step >= 1 && this.state.opt3Step <= whenLen) {
                    this.renderOpt3When(this.state.opt3Step - 1);
                } else if (this.state.opt3Step > whenLen && this.state.opt3Step <= whenLen + whatLen) {
                    this.renderOpt3What(this.state.opt3Step - whenLen - 1);
                } else {
                    this.showResults();
                }
            }
        },

        renderOpt3Bridge(type) {
            this.state.phase = 'bridge';
            this.taskTitle.innerText = "단계 안내";
            this.nextBtn.classList.add('hidden');
            
            let content = {};
            if (type === 'where') {
                content = {
                    title: "공간 기억 (Where)",
                    text: "오늘 방문했던 장소를 천천히 떠올려보세요",
                    iconClass: "icon-where"
                };
            } else if (type === 'when') {
                content = {
                    title: "시간 기억 (When)",
                    text: "오늘 일어난 사건의 순서를 되짚어 볼까요?",
                    iconClass: "icon-when"
                };
            } else if (type === 'what') {
                content = {
                    title: "사물 기억 (What)",
                    text: "방문한 장소에서 보았던 물건들을 떠올려 볼까요?",
                    iconClass: "icon-what"
                };
            }

            this.screenContainer.innerHTML = `
                <div class="prologue-container fade-in">
                    <div class="glass-category-icon ${content.iconClass}"></div>
                    <div class="narrative-box" style="text-align: center; margin-top: 20px;">
                        <p class="narrative-text" style="text-align: center; font-size: 2rem; margin: 0; line-height: 1.4;">${content.text}</p>
                    </div>
                    <button id="bridge-btn" class="prologue-btn" style="margin-top: 50px;">기억 조각 맞추기</button>
                </div>
            `;

            document.getElementById('bridge-btn').addEventListener('click', () => {
                this.state.opt3Bridges[type] = true;
                this.handleOpt3Flow();
            });
        },

        renderOpt3Where() {
            const data = this.config.opt3[this.state.opt3Difficulty].where;
            const qNum = this.state.opt3Difficulty === 'hard' ? 2 : 1;
            this.taskTitle.innerText = `질문 ${qNum}: 공간 기억 (Where)`;
            
            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">${data.question}</h2>
                    <div class="text-options-grid">
                        ${data.options.map(opt => `
                            <button class="text-option-btn" data-answer="${opt}">${opt}</button>
                        `).join('')}
                    </div>
                </div>
            `;

            this.screenContainer.querySelectorAll('.text-option-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const sel = e.currentTarget.dataset.answer;
                    if (sel === data.answer) {
                        this.state.score++;
                        this.state.puzzleResults[0] = true;
                        this.showCustomModal({
                            title: "장소 기억 조각을 찾았습니다!",
                            btnText: "다음 조각 찾기",
                            callback: () => {
                                this.state.opt3Step++;
                                this.handleOpt3Flow();
                            }
                        });
                    } else {
                        this.state.opt3WhereAttempts = (this.state.opt3WhereAttempts || 0) + 1;
                        const optCount = data.options.length;
                        const hintT = optCount <= 3 ? Math.max(1, optCount - 1) : 3;
                        const ansT = optCount <= 3 ? optCount : 5;

                        if (this.state.opt3WhereAttempts === hintT && data.hint) {
                            this.showCustomModal({ title: "힌트", msg: data.hint, btnText: "확인" });
                        } else if (this.state.opt3WhereAttempts < ansT) {
                            this.showCustomModal({ title: "다시 한번 해볼까요?", btnText: "다시 시도" });
                        } else {
                            this.showCustomModal({
                                title: `정답은 '${data.answer}'입니다.`,
                                btnText: "다음 조각 찾기",
                                callback: () => {
                                    this.state.opt3WhereAttempts = 0;
                                    this.state.opt3Step++;
                                    this.handleOpt3Flow();
                                }
                            });
                        }
                    }
                });
            });
        },

        // --- OPTION 2 SPECIFIC QUESTIONS ---
        renderOpt2What() {
            const step = this.state.opt2Step || 0; // Using opt2Step for fine-grained steps

            if (step === 0) {
                // Q1: 오늘 한 행위가 아닌 것은 무엇인가요?
                this.taskTitle.innerText = "질문 1: 행동 기억 (What)";
                this.screenContainer.innerHTML = `
                    <div class="question-screen fade-in">
                        <h2 class="question-text">오늘 한 행위가 아닌 것은 무엇인가요?</h2>
                        <div class="text-options-grid">
                            <button class="text-option-btn" data-answer="폭발음 듣기">폭발음 듣기</button>
                            <button class="text-option-btn" data-answer="간수로부터 도망치기">간수로부터 도망치기</button>
                            <button class="text-option-btn" data-answer="맨홀 뚜껑으로 탈출하기">맨홀 뚜껑으로 탈출하기</button>
                            <button class="text-option-btn" data-answer="약병 발견하기">약병 발견하기</button>
                        </div>
                    </div>
                `;
                
                this.nextBtn.classList.add('hidden');
                this.screenContainer.querySelectorAll('.text-option-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const sel = e.currentTarget.dataset.answer;
                        if (sel === "약병 발견하기") {
                            this.state.score++;
                            this.showCustomModal({
                                title: "정답입니다!",
                                btnText: "다음 질문으로",
                                callback: () => {
                                    this.state.opt2Step = 1;
                                    this.renderOpt2What();
                                }
                            });
                        } else {
                            this.state.opt2WhatAttempts = (this.state.opt2WhatAttempts || 0) + 1;
                            const hintText = "오늘 우리가 한 행위들과 정반대되는 낯선 상황을 떠올려 보세요.";
                            if (this.state.opt2WhatAttempts === 3) {
                                this.showCustomModal({ title: "힌트", msg: hintText, btnText: "확인" });
                            } else if (this.state.opt2WhatAttempts < 5) {
                                this.showCustomModal({ title: "다시 한번 해볼까요?", btnText: "다시 시도" });
                            } else {
                                this.showCustomModal({
                                    title: "정답은 '약병 발견하기'입니다.",
                                    btnText: "확인",
                                    callback: () => {
                                        this.state.opt2WhatAttempts = 0;
                                        this.state.opt2Step = 1;
                                        this.renderOpt2What();
                                    }
                                });
                            }
                        }
                    });
                });
                return;
            }

            if (step === 1) {
                // Q2: 오늘 수사 현장에서 보지 않았던 물건을 고르세요
                this.taskTitle.innerText = "질문 2: 사물 기억 (What)";
                
                // Defined items for Q2
                const q2Items = [
                    { id: '1_hall_police_re', name: '경찰 로봇', img: 'assets/ep8/what/3d_object/remove_bg/1_hall_police_re.png', isDistractor: false },
                    { id: '2_parkingLot_Car', name: '사이버 자동차', img: 'assets/ep8/what/3d_object/remove_bg/2_parkingLot_Car.png', isDistractor: false },
                    { id: '2_parkingLot_Sign', name: '주차 표지판', img: 'assets/ep8/what/3d_object/remove_bg/2_parkingLot_Sign.png', isDistractor: false },
                    { id: '4_money', name: '돈뭉치', img: 'assets/ep8/what/3d_object/remove_bg/4_turker_experimentalRoom_1_chemistry_money.png', isDistractor: false },
                    { id: 'id_card_distractor', name: '출입증', img: 'assets/ep8/what/3d_object/remove_bg/id_card_distractor.png', isDistractor: true }
                ];
                
                const shuffledItems = [...q2Items].sort(() => Math.random() - 0.5);

                this.screenContainer.innerHTML = `
                    <div class="question-screen fade-in">
                        <h2 class="question-text">오늘 수사 현장에서 보지 않았던 물건을 고르세요</h2>
                        <div class="objects-container single-row" style="margin-top: 50px;">
                            ${shuffledItems.map(obj => `
                                <div class="object-item" data-id="${obj.id}">
                                    <img src="${obj.img}" alt="${obj.name}">
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;

                this.nextBtn.classList.add('hidden');
                this.screenContainer.querySelectorAll('.object-item').forEach(item => {
                    item.addEventListener('click', (e) => {
                        const id = e.currentTarget.dataset.id;
                        if (id === 'id_card_distractor') {
                            this.state.score++;
                            this.showCustomModal({
                                title: "정답입니다!",
                                btnText: "다음 단계로",
                                callback: () => {
                                    this.state.currentQuestionIndex++;
                                    this.showQuestion();
                                }
                            });
                        } else {
                            this.state.opt2WhatAttempts = (this.state.opt2WhatAttempts || 0) + 1;
                            const hintText = "우리가 조사했던 도구들 중 '출입'과 관련된 물건이 있었나요?";
                            if (this.state.opt2WhatAttempts === 3) {
                                this.showCustomModal({ title: "힌트", msg: hintText, btnText: "확인" });
                            } else if (this.state.opt2WhatAttempts < 5) {
                                this.showCustomModal({ title: "다시 한번 해볼까요?", btnText: "다시 시도" });
                            } else {
                                this.showCustomModal({
                                    title: "정답은 '출입증'입니다.",
                                    btnText: "확인",
                                    callback: () => {
                                        this.state.opt2WhatAttempts = 0;
                                        this.state.currentQuestionIndex++;
                                        this.showQuestion();
                                    }
                                });
                            }
                        }
                    });
                });
                return;
            }

            // Original logic for subsequent steps if needed
            this.taskTitle.innerText = "질문 1: 사물 기억 (전체 발견)";

            this.nextBtn.classList.add('hidden');
            this.nextBtn.innerText = "다 골랐어요";

            this.screenContainer.querySelectorAll('.object-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    const id = e.currentTarget.dataset.id;
                    if (this.state.opt2WhatSelected.includes(id)) {
                        this.state.opt2WhatSelected = this.state.opt2WhatSelected.filter(i => i !== id);
                        e.currentTarget.classList.remove('selected');
                    } else {
                        this.state.opt2WhatSelected.push(id);
                        e.currentTarget.classList.add('selected');
                    }

                    if (this.state.opt2WhatSelected.length > 0) {
                        this.nextBtn.classList.remove('hidden');
                    } else {
                        this.nextBtn.classList.add('hidden');
                    }
                });
            });
        },

        checkOpt2WhatAnswer() {
            // Only Correct items should be selected
            const correctIds = this.config.objects.filter(o => o.isCorrect).map(o => o.id);
            const isCorrect = this.state.opt2WhatSelected.length === correctIds.length && 
                              this.state.opt2WhatSelected.every(id => correctIds.includes(id));
            if (isCorrect) {
                this.state.score++;
                this.showCustomModal({
                    title: "모두 정확하게 찾으셨어요!",
                    btnText: "다음 질문으로",
                    callback: () => {
                        this.state.currentQuestionIndex++;
                        this.showQuestion();
                    }
                });
            } else {
                this.state.opt2WhatAttempts++;
                if (this.state.opt2WhatAttempts < 5) {
                    this.showCustomModal({
                        title: "아직 찾지 못한 물건이 있어요",
                        btnText: "다시 시도",
                        callback: () => {}
                    });
                } else {
                    // Final failure popup with all 7 correct objects
                    this.showCustomModal({
                        title: "오늘 발견한 물건들은 다음과 같아요",
                        images: this.config.objects.filter(obj => obj.isCorrect).map(obj => ({
                            path: obj.img,
                            name: obj.name
                        })),
                        btnText: "확인",
                        callback: () => {
                            this.state.currentQuestionIndex++;
                            this.showQuestion();
                        }
                    });
                }
            }
        },

        renderOpt2Where() {
            const step = this.state.opt2MatchStep;
            const actualIdx = this.state.opt2MatchOrder[step];
            const trial = this.state.trials[actualIdx];
            this.state.opt2WhereSelected = [];
            
            const bgPath = trial.env.removeBg;
            
            // Fixed numbering for Option 2: Q3, Q4 are Matching
            this.taskTitle.innerText = `질문 ${step + 3}: 장소-사물 매칭 (${step + 1}/2)`;
            
            // Dynamic items for matching phase based on step
            let currentItems = [];
            if (step === 0) {
                // Q3 (Parking): Manhole, Car, Sign, Money, Dog
                currentItems = ['2_parkingLot_Manhole', '2_parkingLot_Car', '2_parkingLot_Sign', '4_money', '5_dog'];
            } else if (step === 1) {
                // Q4 (Chemistry): Money, Dog, Gun, Amulet, Remote
                currentItems = ['4_money', '5_dog', '7_gun', '7_amulet', '2_car_remoteController'];
            }
            
            const shuffledOptions = this.config.objects.filter(obj => currentItems.includes(obj.id));
            shuffledOptions.sort(() => Math.random() - 0.5);
            
            // Calculate how many correct items the user needs to find for this specific scene
            const correctIdsForThisScene = trial.env.objIds || [trial.env.objId];
            const correctCount = correctIdsForThisScene.length;

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">
                        해당 장소에 있었던 물체는 무엇인가요?
                        <span style="color: #60a5fa; font-size: 0.8em; margin-left: 10px;">(총 ${correctCount}개를 찾으세요)</span>
                    </h2>
                    <div class="place-card" style="
                        width: 500px; height: 300px; margin-bottom: 30px;
                        background-image: url('${bgPath}');
                        cursor: default;
                    "></div>
                    <div class="objects-container single-row">
                        ${shuffledOptions.map(obj => `
                            <div class="object-item" data-id="${obj.id}">
                                <img src="${obj.img}" alt="${obj.name}">
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            this.nextBtn.innerText = "다 골랐어요";

            this.screenContainer.querySelectorAll('.object-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    const id = e.currentTarget.dataset.id;
                    if (this.state.opt2WhereSelected.includes(id)) {
                        this.state.opt2WhereSelected = this.state.opt2WhereSelected.filter(i => i !== id);
                        e.currentTarget.classList.remove('selected');
                    } else {
                        this.state.opt2WhereSelected.push(id);
                        e.currentTarget.classList.add('selected');
                    }

                    if (this.state.opt2WhereSelected.length > 0) {
                        this.nextBtn.classList.remove('hidden');
                    } else {
                        this.nextBtn.classList.add('hidden');
                    }
                });
            });
        },

        checkOpt2WhereAnswer() {
            const step = this.state.opt2MatchStep;
            const actualIdx = this.state.opt2MatchOrder[step];
            const trial = this.state.trials[actualIdx];
            
            // Handle multiple objects (same logic as Ep5 Opt 1 Q2)
            const correctIds = trial.env.objIds || [trial.env.objId];
            
            const isCorrect = this.state.opt2WhereSelected.length === correctIds.length && 
                              correctIds.every(id => this.state.opt2WhereSelected.includes(id));
            
            if (isCorrect) {
                this.state.score++;
                this.state.opt2WhereStepAttempts = 0;
                this.showCustomModal({
                    title: "잘 하셨어요!",
                    btnText: step < 1 ? "다음 장소로" : "다음 질문으로",
                    callback: () => {
                        if (step < 1) {
                            this.state.opt2MatchStep++;
                            this.renderOpt2Where();
                        } else {
                            this.state.currentQuestionIndex++;
                            this.showQuestion();
                        }
                    }
                });
            } else {
                this.state.opt2WhereStepAttempts++;
                if (this.state.opt2WhereStepAttempts === 3) {
                    this.showCustomModal({ title: "힌트", msg: "해당 장소의 배경에서 우리가 클릭했던 물건을 기억해 보세요.", btnText: "확인" });
                } else if (this.state.opt2WhereStepAttempts < 5) {
                    this.showCustomModal({
                        title: "다시 한번 해볼까요?",
                        btnText: "다시 시도",
                        callback: () => {}
                    });
                } else {
                    // Final failure for this step - show correct objects grid
                    this.showCustomModal({
                        title: "해당 장소에서 발견한 물건은 다음과 같아요",
                        images: trial.objs.map(obj => ({
                            path: obj.img,
                            name: obj.name
                        })),
                        btnText: step < 1 ? "다음 장소로" : "확인",
                        callback: () => {
                            this.state.opt2WhereStepAttempts = 0;
                            if (step < 1) {
                                this.state.opt2MatchStep++;
                                this.renderOpt2Where();
                            } else {
                                this.state.currentQuestionIndex++;
                                this.showQuestion();
                            }
                        }
                    });
                }
            }
        },

        renderOpt3When(idx) {
            const data = this.config.opt3[this.state.opt3Difficulty].when[idx];
            let qNum;
            let groupName = "시간 기억 (When)";

            if (this.state.opt3Difficulty === 'hard') {
                if (idx === 1) qNum = 1;      // Moving Lot-Lab to Q1
                else if (idx === 0) qNum = 3; // Moving Order to Q3
                else qNum = idx + 2; 
            } else {
                qNum = idx + 2;
                if (qNum === 2) groupName = "공간 기억 (Where)";
            }
            this.taskTitle.innerText = `질문 ${qNum}: ${groupName}`;
            
            if (data.type === 'order') {
                this.renderOpt3WhenOrder(data);
            } else if (data.type === 'text') {
                this.renderOpt3WhenText(data);
            } else if (data.type === 'image') {
                this.renderOpt3WhenImage(data);
            }
        },

        renderOpt3WhenOrder(data) {
            const historyHtml = this.state.correctWhenIds.map((id, index) => {
                // Find label in either options or distractors
                const optIdx = data.ids.indexOf(id);
                const text = optIdx !== -1 ? data.options[optIdx] : (data.distractors.find(d => d.id === id)?.text || '');
                return `
                    <div class="history-item">
                        <div class="history-card" style="display: flex; align-items: center; justify-content: center; text-align: center; color: white; font-weight: 600; font-size: 0.95rem; line-height: 1.3; padding: 5px;">
                            ${text}
                        </div>
                        <span class="history-label">${this.ordinals[index]}</span>
                    </div>
                `;
            }).join('');

            // Build the list of available options (correct items not yet picked + all distractors)
            let allObjs = data.options.map((text, i) => ({ text, id: data.ids[i] }));
            if (data.distractors) {
                allObjs = [...allObjs, ...data.distractors];
            }

            const shuffledOptions = allObjs
                .filter(opt => !this.state.correctWhenIds.includes(opt.id))
                .sort(() => Math.random() - 0.5);

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <div class="history-strip">${historyHtml}</div>
                    <h2 class="question-text">${data.question}</h2>
                    <div class="text-options-grid">
                        ${shuffledOptions.map(opt => `
                            <button class="text-option-btn" data-id="${opt.id}">${opt.text}</button>
                        `).join('')}
                    </div>
                </div>
            `;

            this.screenContainer.querySelectorAll('.text-option-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const selId = e.currentTarget.dataset.id;
                    const correctId = data.ids[this.state.correctWhenIds.length];

                    if (selId === correctId) {
                        this.state.score++;
                        this.state.puzzleResults[this.state.opt3Step] = true;
                        this.state.correctWhenIds.push(selId);
                        if (this.state.correctWhenIds.length === data.ids.length) {
                            this.showCustomModal({ title: "시간 기억 조각을 찾았습니다!", btnText: "다음 조각 찾기", callback: () => {
                                this.state.opt3Step++;
                                this.state.correctWhenIds = []; // Clear for other uses if needed
                                this.handleOpt3Flow();
                            }});
                        } else {
                            this.renderOpt3WhenOrder(data);
                        }
                    } else {
                        this.state.opt3WhenOrderAttempts = (this.state.opt3WhenOrderAttempts || 0) + 1;
                        // For order questions, we count the current buttons available
                        const optCount = data.options.length; 
                        const hintT = optCount <= 3 ? Math.max(1, optCount - 1) : 3;
                        const ansT = optCount <= 3 ? optCount : 5;

                        if (this.state.opt3WhenOrderAttempts === hintT && data.hint) {
                            this.showCustomModal({ title: "힌트", msg: data.hint, btnText: "확인" });
                        } else if (this.state.opt3WhenOrderAttempts < ansT) {
                            this.showCustomModal({ title: "다시 한번 해볼까요?", btnText: "다시 시도" });
                        } else {
                            const currentTargetIndex = this.state.correctWhenIds.length;
                            const correctText = data.options[data.ids.indexOf(correctId)];
                            this.showCustomModal({
                                title: `${currentTargetIndex + 1}번째 정답은 '${correctText}'입니다.`,
                                btnText: "다음으로",
                                callback: () => {
                                    this.state.opt3WhenOrderAttempts = 0;
                                    this.state.correctWhenIds.push(correctId);
                                    if (this.state.correctWhenIds.length === data.ids.length) {
                                        this.showCustomModal({ title: "시간 기억 조각을 찾았습니다!", btnText: "다음 조각 찾기", callback: () => {
                                            this.state.opt3Step++;
                                            this.state.correctWhenIds = [];
                                            this.handleOpt3Flow();
                                        }});
                                    } else {
                                        this.renderOpt3WhenOrder(data);
                                    }
                                }
                            });
                        }
                    }
                });
            });
        },

        renderOpt3WhenText(data) {
            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">${data.question}</h2>
                    <div class="text-options-grid">
                        ${data.options.map(opt => `<button class="text-option-btn" data-answer="${opt}">${opt}</button>`).join('')}
                    </div>
                </div>
            `;
            this.bindTextOptions(data);
        },

        renderOpt3WhenImage(data) {
            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">${data.question}</h2>
                    <div class="place-strip" style="display: flex !important; flex-wrap: wrap; gap: 40px; justify-content: center; margin-top: 40px;">
                        ${data.options.map(opt => `
                            <div class="place-card" data-answer="${opt.id}" style="
                                background-image: url('${opt.img}'); 
                                width: 350px; 
                                height: 220px; 
                                border-radius: 16px; 
                                border-width: 3px; 
                                box-shadow: 0 8px 32px rgba(0,0,0,0.3);
                                cursor: pointer;
                                transition: transform 0.2s, box-shadow 0.2s;
                            " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'"></div>
                        `).join('')}
                    </div>
                </div>
            `;
            this.screenContainer.querySelectorAll('.place-card').forEach(card => {
                card.addEventListener('click', () => {
                    if (card.dataset.answer === data.answer) {
                        this.state.score++;
                        this.state.puzzleResults[this.state.opt3Step] = true;
                        this.state.opt3WhenAttempts = 0;
                        this.showCustomModal({ title: "시간 기억 조각을 찾았습니다!", btnText: "다음 조각 찾기", callback: () => { this.state.opt3Step++; this.handleOpt3Flow(); } });
                    } else {
                        this.state.opt3WhenAttempts = (this.state.opt3WhenAttempts || 0) + 1;
                        const optCount = data.options.length;
                        const hintT = optCount <= 3 ? Math.max(1, optCount - 1) : 3;
                        const ansT = optCount <= 3 ? optCount : 5;

                        if (this.state.opt3WhenAttempts === hintT && data.hint) {
                            this.showCustomModal({ title: "힌트", msg: data.hint, btnText: "확인" });
                        } else if (this.state.opt3WhenAttempts < ansT) {
                            this.showCustomModal({ title: "다시 한번 해볼까요?", btnText: "다시 시도" });
                        } else {
                            const correctOption = data.options.find(opt => opt.id === data.answer);
                            this.showCustomModal({
                                title: "정답은 이 장소였습니다.",
                                img: correctOption.img,
                                btnText: "확인",
                                callback: () => {
                                    this.state.opt3WhenAttempts = 0;
                                    this.state.opt3Step++;
                                    this.handleOpt3Flow();
                                }
                            });
                        }
                    }
                });
            });
        },

        renderOpt3What(idx) {
            const data = this.config.opt3[this.state.opt3Difficulty].what[idx];
            const whenLen = this.config.opt3[this.state.opt3Difficulty].when.length;
            this.taskTitle.innerText = `질문 ${idx + whenLen + 2}: 사물 기억 (What)`;
            this.state.opt3WhatSelected = [];
            
            const env = this.config.environments.find(e => e.id === data.location);
            const correctCount = (env.objIds || [env.objId]).length;

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">
                        ${data.question}
                        <span style="color: #60a5fa; font-size: 0.8em; margin-left: 10px;">(총 ${correctCount}개를 찾으세요)</span>
                    </h2>
                    <div class="place-card" style="
                        width: 500px; height: 300px; margin: 0 auto 30px auto;
                        background-image: url('${env.bg}');
                        cursor: default;
                        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                    "></div>
                    <div class="objects-container single-row"></div>
                </div>
            `;

            const container = this.screenContainer.querySelector('.objects-container');
            let showItems = this.config.objects;

            if (data.options) {
                showItems = showItems.filter(item => data.options.includes(item.id));
            } else {
                // Hard mode: Dynamic 6 options (Correct items + random distractors)
                const env = this.config.environments.find(e => e.id === data.location);
                const correctIds = env.objIds || [env.objId];
                const correctItems = showItems.filter(item => correctIds.includes(item.id));
                const otherItems = showItems.filter(item => !correctIds.includes(item.id));
                const shuffledOthers = [...otherItems].sort(() => Math.random() - 0.5);
                showItems = [...correctItems, ...shuffledOthers.slice(0, 6 - correctItems.length)];
            }
            
            const shuffledItems = [...showItems].sort(() => Math.random() - 0.5);
            
            shuffledItems.forEach(item => {
                const div = document.createElement('div');
                div.className = 'object-item';
                div.dataset.id = item.id;
                div.innerHTML = `<img src="${item.img}" alt="${item.name}">`;
                div.onclick = (e) => {
                    const id = e.currentTarget.dataset.id;
                    if (this.state.opt3WhatSelected.includes(id)) {
                        this.state.opt3WhatSelected = this.state.opt3WhatSelected.filter(i => i !== id);
                        e.currentTarget.classList.remove('selected');
                    } else {
                        this.state.opt3WhatSelected.push(id);
                        e.currentTarget.classList.add('selected');
                    }

                    if (this.state.opt3WhatSelected.length > 0) {
                        this.nextBtn.classList.remove('hidden');
                        this.nextBtn.innerText = `다 골랐어요 (${this.state.opt3WhatSelected.length}/${correctCount})`;
                    } else {
                        this.nextBtn.classList.add('hidden');
                    }
                };
                container.appendChild(div);
            });
            
            this.nextBtn.classList.add('hidden');
            this.nextBtn.innerText = `다 골랐어요 (0/${correctCount})`;
            
            // Force set onclick directly to ensure responsiveness in Option 3
            this.nextBtn.onclick = () => this.checkOpt3WhatAnswer();
        },

        checkOpt3WhatAnswer() {
            const config = this.config.opt3[this.state.opt3Difficulty];
            const whenLen = config.when.length;
            const idx = this.state.opt3Step - whenLen - 1;
            const data = config.what[idx];
            const env = this.config.environments.find(e => e.id === data.location);
            const correctIds = env.objIds || [env.objId];

            const isCorrect = this.state.opt3WhatSelected.length === correctIds.length && 
                              correctIds.every(id => this.state.opt3WhatSelected.includes(id));

            if (isCorrect) {
                this.state.score++;
                this.state.puzzleResults[this.state.opt3Step] = true;
                this.state.opt3WhatAttempts = 0;
                this.showCustomModal({
                    title: "사물 기억 조각을 찾았습니다!",
                    btnText: "다음 조각 찾기",
                    callback: () => {
                        this.state.opt3Step++;
                        this.handleOpt3Flow();
                    }
                });
            } else {
                this.state.opt3WhatAttempts = (this.state.opt3WhatAttempts || 0) + 1;
                const optCount = data.options ? data.options.length : 6; // Hard mode defaults to 6
                const hintT = optCount <= 3 ? Math.max(1, optCount - 1) : 3;
                const ansT = optCount <= 3 ? optCount : 5;

                if (this.state.opt3WhatAttempts === hintT && data.hint) {
                    this.showCustomModal({ title: "힌트", msg: data.hint, btnText: "확인" });
                } else if (this.state.opt3WhatAttempts < ansT) {
                    this.showCustomModal({
                        title: "다시 한번 해볼까요?",
                        btnText: "다시 시도"
                    });
                } else {
                    const correctObjects = this.config.objects.filter(obj => correctIds.includes(obj.id));
                    this.showCustomModal({
                        title: "이 장소에서 발견한 물건들은 다음과 같아요",
                        images: correctObjects.map(obj => ({ path: obj.img, name: obj.name })),
                        btnText: "확인",
                        callback: () => {
                            this.state.opt3WhatAttempts = 0;
                            this.state.opt3Step++;
                            this.handleOpt3Flow();
                        }
                    });
                }
            }
        },

        bindTextOptions(data) {
            this.screenContainer.querySelectorAll('.text-option-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    if (btn.dataset.answer === data.answer) {
                        this.state.score++;
                        this.state.puzzleResults[this.state.opt3Step] = true;
                        this.state.opt3WhenAttempts = 0;
                        this.showCustomModal({ title: "시간 기억 조각을 찾았습니다!", btnText: "다음 조각 찾기", callback: () => { this.state.opt3Step++; this.handleOpt3Flow(); } });
                    } else {
                        this.state.opt3WhenAttempts = (this.state.opt3WhenAttempts || 0) + 1;
                        const optCount = data.options ? data.options.length : 2;
                        const hintT = optCount <= 3 ? Math.max(1, optCount - 1) : 3;
                        const ansT = optCount <= 3 ? optCount : 5;

                        if (this.state.opt3WhenAttempts === hintT && data.hint) {
                            this.showCustomModal({ title: "힌트", msg: data.hint, btnText: "확인" });
                        } else if (this.state.opt3WhenAttempts < ansT) {
                            this.showCustomModal({ title: "다시 한번 해볼까요?", btnText: "다시 시도" });
                        } else {
                            this.showCustomModal({
                                title: `정답은 '${data.answer}'입니다.`,
                                btnText: "확인",
                                callback: () => {
                                    this.state.opt3WhenAttempts = 0;
                                    this.state.opt3Step++;
                                    this.handleOpt3Flow();
                                }
                            });
                        }
                    }
                });
            });
        },

        renderWhereQuestion() {
            // Question numbering logic
            let qNum;
            if (this.config === this.configs.ep5) {
                if (this.state.selectedOption === 1) qNum = 1;
                else if (this.state.selectedOption === 2) qNum = this.state.whereStep === 0 ? 5 : 6;
            } else {
                qNum = 1;
            }

            if (this.config === this.configs.ep5 && this.state.whereStep === 0) {
                this.taskTitle.innerText = `질문 ${qNum}: 공간 기억 (Where)`;
                this.screenContainer.innerHTML = `
                    <div class="question-screen fade-in">
                        <h2 class="question-text">주차장에서 차를 탄 주인공의 목적지는 어디였나요?</h2>
                        <div class="text-options-grid">
                            <button class="text-option-btn" data-answer="터커 생명 연구소">터커 생명 연구소</button>
                            <button class="text-option-btn" data-answer="신호등이 있는 교차로">신호등이 있는 교차로</button>
                        </div>
                    </div>
                `;
                this.screenContainer.querySelectorAll('.text-option-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const sel = e.currentTarget.dataset.answer;
                        if (sel === "터커 생명 연구소") {
                            this.state.score++;
                            this.state.q1Attempts = 0;
                            this.showCustomModal({
                                title: "정답입니다!",
                                btnText: "다음 질문으로",
                                callback: () => {
                                    this.state.whereStep = 1;
                                    this.renderWhereQuestion();
                                }
                            });
                        } else {
                            this.state.q1Attempts = (this.state.q1Attempts || 0) + 1;
                            const hintText = this.config.whereHintQ1;
                            // Ep 5 Option 3 easy mode start question has 2 text buttons usually, but checking dynamically
                            const optCount = this.screenContainer.querySelectorAll('.text-option-btn').length;
                            const hintT = optCount <= 3 ? Math.max(1, optCount - 1) : 3;
                            const ansT = optCount <= 3 ? optCount : 5;

                            if (this.state.q1Attempts === hintT && hintText) {
                                this.showCustomModal({ title: "힌트", msg: hintText, btnText: "확인" });
                            } else if (this.state.q1Attempts < ansT) {
                                this.showCustomModal({ title: "다시 한번 해볼까요?", btnText: "다시 시도" });
                            } else {
                                this.showCustomModal({
                                    title: "정답은 '터커 생명 연구소'입니다.",
                                    btnText: "확인",
                                    callback: () => {
                                        this.state.q1Attempts = 0;
                                        this.state.whereStep = 1;
                                        this.renderWhereQuestion();
                                    }
                                });
                            }
                        }
                    });
                });
                return;
            }

            this.taskTitle.innerText = `질문 ${qNum}: 공간 기억 (Where)`;
            
            let options;
            let questionText;
            let hintText;
            let isTextType = false;

            if (this.state.selectedOption === 3) {
                const data = this.config.opt3[this.state.opt3Difficulty].where;
                questionText = data.question;
                options = data.options;
                hintText = data.hint;
                isTextType = true;
            } else {
                options = this.config.backgroundOptions;
                questionText = "이 중에서 오늘 가지 않은 곳은 어디일까요?";
                hintText = this.config.whereHintQ2;
            }
            
            if (isTextType) {
                this.screenContainer.innerHTML = `
                    <div class="question-screen fade-in">
                        <h2 class="question-text">${questionText}</h2>
                        <div class="text-options-grid">
                            ${options.map(opt => `<button class="text-option-btn" data-answer="${opt}">${opt}</button>`).join('')}
                        </div>
                    </div>
                `;
                
                this.nextBtn.classList.add('hidden');
                this.screenContainer.querySelectorAll('.text-option-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const sel = e.currentTarget.dataset.answer;
                        const data = this.config.opt3[this.state.opt3Difficulty].where;
                        if (sel === data.answer) {
                            this.state.score++;
                            this.showCustomModal({
                                title: "잘 하셨어요!",
                                btnText: "다음 질문으로",
                                callback: () => {
                                    this.state.currentQuestionIndex++;
                                    this.showQuestion();
                                }
                            });
                        } else {
                            this.state.q1Attempts++;
                            const optCount = options.length;
                            const hintT = optCount <= 3 ? Math.max(1, optCount - 1) : 3;
                            const ansT = optCount <= 3 ? optCount : 5;

                            if (this.state.q1Attempts === hintT && hintText) {
                                this.showCustomModal({ title: "힌트", msg: hintText, btnText: "확인" });
                            } else if (this.state.q1Attempts < ansT) {
                                this.showCustomModal({ title: "다시 한번 해볼까요?", btnText: "다시 시도" });
                            } else {
                                this.showCustomModal({
                                    title: `정답은 '${data.answer}'입니다.`,
                                    btnText: "확인",
                                    callback: () => {
                                        this.state.currentQuestionIndex++;
                                        this.showQuestion();
                                    }
                                });
                            }
                        }
                    });
                });
                return;
            }

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">${questionText}</h2>
                    <div class="place-strip">
                        ${options.map(bg => `
                            <div class="place-card" data-id="${bg.id}" style="
                                background-image: url('${bg.img}');
                            "></div>
                        `).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            this.screenContainer.querySelectorAll('.place-card').forEach(card => {
                card.addEventListener('click', (e) => {
                    const selectedId = e.currentTarget.dataset.id;
                    const selectedBg = options.find(o => o.id === selectedId);
                    const isCorrect = !selectedBg.isVisited;
                    
                    if (isCorrect) {
                        this.state.score++;
                        this.showCustomModal({
                            title: "잘 하셨어요!",
                            btnText: "다음 질문으로",
                            callback: () => {
                                this.state.currentQuestionIndex++;
                                this.showQuestion();
                            }
                        });
                    } else {
                        this.state.q1Attempts++;
                        const optCount = options.length;
                        const hintT = optCount <= 3 ? Math.max(1, optCount - 1) : 3;
                        const ansT = optCount <= 3 ? optCount : 5;

                        if (this.state.q1Attempts === hintT && this.config.whereHintQ2) {
                            this.showCustomModal({ title: "힌트", msg: this.config.whereHintQ2, btnText: "확인" });
                        } else if (this.state.q1Attempts < ansT) {
                            this.showCustomModal({
                                title: "다시 한번 해볼까요?",
                                btnText: "다시 시도"
                            });
                        } else {
                            const correctOption = options.find(o => !o.isVisited);
                            this.showCustomModal({
                                title: "오늘은 다음 장소에 방문하지 않았어요",
                                img: correctOption.img,
                                btnText: "확인",
                                callback: () => {
                                    this.state.currentQuestionIndex++;
                                    this.showQuestion();
                                }
                            });
                        }
                    }
                });
            });
        },

        renderWhatQuestion() {
            const step = this.state.q2MatchStep;
            const totalObjectSteps = this.state.q2MatchOrder.length; // 3 for EP5
            const totalPhase2Steps = totalObjectSteps + 2; // +1 identification, +1 order
            
            // Step 4: Action Identification (Which one is NOT...)
            if (this.config === this.configs.ep5 && step === totalObjectSteps) {
                this.taskTitle.innerText = `질문 2: 행동 기억 (${step + 1}/${totalPhase2Steps})`;
                this.screenContainer.innerHTML = `
                    <div class="question-screen fade-in">
                        <h2 class="question-text">오늘 겪은 행위가 아닌 것은 무엇인가요?</h2>
                        <div class="text-options-grid">
                            <button class="text-option-btn" data-answer="폭발음 듣기">폭발음 듣기</button>
                            <button class="text-option-btn" data-answer="간수로부터 도망치기">간수로부터 도망치기</button>
                            <button class="text-option-btn" data-answer="맨홀 뚜껑으로 탈출하기">맨홀 뚜껑으로 탈출하기</button>
                            <button class="text-option-btn" data-answer="약병 발견하기">약병 발견하기</button>
                        </div>
                    </div>
                `;
                
                this.nextBtn.classList.add('hidden');
                this.screenContainer.querySelectorAll('.text-option-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const sel = e.currentTarget.dataset.answer;
                        if (sel === "약병 발견하기") {
                            this.state.score++;
                            this.state.opt2WhatAttempts = 0;
                            this.showCustomModal({
                                title: "정답입니다!",
                                btnText: "다음 질문으로",
                                callback: () => {
                                    this.state.q2MatchStep++;
                                    this.renderWhatQuestion();
                                }
                            });
                        } else {
                            this.state.opt2WhatAttempts = (this.state.opt2WhatAttempts || 0) + 1;
                            const hintText = "오늘 우리가 발견한 물건들과 다른 낯선 행위를 찾아보세요.";
                            if (this.state.opt2WhatAttempts === 3) {
                                this.showCustomModal({ title: "힌트", msg: hintText, btnText: "확인" });
                            } else if (this.state.opt2WhatAttempts < 5) {
                                this.showCustomModal({ title: "다시 한번 해볼까요?", btnText: "다시 시도" });
                            } else {
                                this.showCustomModal({
                                    title: "정답은 '약병 발견하기'입니다.",
                                    btnText: "확인",
                                    callback: () => {
                                        this.state.opt2WhatAttempts = 0;
                                        this.state.q2MatchStep++;
                                        this.renderWhatQuestion();
                                    }
                                });
                            }
                        }
                    });
                });
                return;
            }

            // Step 5: Action Order Sequence
            if (this.config === this.configs.ep5 && step === totalObjectSteps + 1) {
                this.taskTitle.innerText = `질문 2: 행동 기억 (${step + 1}/${totalPhase2Steps})`;
                const orderItems = ['간수로부터 도망치기', '맨홀 뚜껑으로 탈출하기', '폭발음 듣기'];
                const correctOrder = [...orderItems];
                const shuffledOrder = [...orderItems].sort(() => Math.random() - 0.5);
                this.state.q2OrderSelected = [];

                this.screenContainer.innerHTML = `
                    <div class="question-screen fade-in">
                        <h2 class="question-text">오늘 겪은 사건들의 순서는 어떻게 되나요?</h2>
                        <div class="history-strip" style="min-height: 100px; margin-bottom: 20px; justify-content: center;">
                            <div id="selection-display" style="display: flex; gap: 20px;"></div>
                        </div>
                        <div class="text-options-grid">
                            ${shuffledOrder.map(item => `<button class="text-option-btn action-order-btn" data-answer="${item}">${item}</button>`).join('')}
                        </div>
                    </div>
                `;

                const display = this.screenContainer.querySelector('#selection-display');
                this.screenContainer.querySelectorAll('.action-order-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const sel = e.currentTarget.dataset.answer;
                        if (this.state.q2OrderSelected.includes(sel)) return;

                        this.state.q2OrderSelected.push(sel);
                        e.currentTarget.classList.add('selected');
                        
                        const idx = this.state.q2OrderSelected.length;
                        const itemDiv = document.createElement('div');
                        itemDiv.className = 'history-item fade-in';
                        itemDiv.innerHTML = `
                            <div class="history-card" style="display: flex; align-items: center; justify-content: center; background: #2d3748; padding: 10px; text-align: center; color: white; font-size: 0.9rem;">
                                ${sel}
                            </div>
                            <span class="history-label">${this.ordinals[idx-1]}</span>
                        `;
                        display.appendChild(itemDiv);

                        if (this.state.q2OrderSelected.length === 3) {
                            this.nextBtn.classList.remove('hidden');
                            this.nextBtn.innerText = "다 골랐어요";
                        }
                    });
                });

                this.nextBtn.onclick = () => {
                    const isCorrect = this.state.q2OrderSelected.every((val, i) => val === correctOrder[i]);
                    if (isCorrect) {
                        this.state.score++;
                        this.showCustomModal({
                            title: "정답입니다!",
                            btnText: "다음 단계로",
                            callback: () => {
                                this.state.currentQuestionIndex++;
                                this.showQuestion();
                            }
                        });
                    } else {
                        this.state.actionStepAttempts = (this.state.actionStepAttempts || 0) + 1;
                        const hintText = "도망치고, 탈출하고, 폭발음이 들렸던 사건의 순서를 기억해 보세요.";
                        if (this.state.actionStepAttempts === 3) {
                            this.showCustomModal({ title: "힌트", msg: hintText, btnText: "확인" });
                        } else if (this.state.actionStepAttempts < 5) {
                            this.showCustomModal({
                                title: "순서가 조금 틀린 것 같아요",
                                btnText: "다시 시도",
                                callback: () => {
                                    this.state.q2OrderSelected = [];
                                    this.renderWhatQuestion();
                                }
                            });
                        } else {
                            const correctActionTexts = correctOrder.join(" ➔ ");
                            this.showCustomModal({
                                title: "사건들은 다음 순서대로 일어났어요",
                                msg: correctActionTexts,
                                btnText: "확인",
                                callback: () => {
                                    this.state.actionStepAttempts = 0;
                                    this.state.currentQuestionIndex++;
                                    this.showQuestion();
                                }
                            });
                        }
                    }
                };
                return;
            }

            const actualIdx = this.state.q2MatchOrder[step];
            const trial = this.state.trials[actualIdx];
            this.state.q2Selected = [];
            
            const totalPhases = this.config === this.configs.ep5 ? totalPhase2Steps : totalObjectSteps;
            this.taskTitle.innerText = `질문 2: 사물 기억 (${step + 1}/${totalPhases})`;
            
            const bgPath = trial.env.removeBg;
            const correctIds = trial.env.objIds || [trial.env.objId];
            const correctCount = correctIds.length;

            // Define show items: All correct + random others to make total 5
            // Exclude 'id_card_distractor' and 'backpack' as requested
            let allObjs = this.config.objects;
            const correctItems = allObjs.filter(obj => correctIds.includes(obj.id));
            const otherItems = allObjs.filter(obj => 
                !correctIds.includes(obj.id) && 
                obj.id !== 'id_card_distractor' && 
                obj.id !== 'backpack'
            );
            
            const shuffledOthers = [...otherItems].sort(() => Math.random() - 0.5);
            const showItems = [...correctItems, ...shuffledOthers.slice(0, 5 - correctItems.length)]
                                .sort(() => Math.random() - 0.5);

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">
                        해당 장소에 있었던 물체는 무엇인가요?
                        <span style="color: #60a5fa; font-size: 0.8em; margin-left: 10px;">(총 ${correctCount}개를 찾으세요)</span>
                    </h2>
                    <div class="place-card" style="
                        width: 500px; height: 300px; margin-bottom: 30px;
                        background-image: url('${bgPath}');
                        cursor: default;
                    "></div>
                    <div class="objects-container single-row">
                        ${showItems.map(obj => `
                            <div class="object-item" data-id="${obj.id}">
                                <img src="${obj.img}" alt="${obj.name}">
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            this.nextBtn.innerText = `다 골랐어요 (0/${correctCount})`;

            this.screenContainer.querySelectorAll('.object-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    const id = e.currentTarget.dataset.id;
                    if (this.state.q2Selected.includes(id)) {
                        this.state.q2Selected = this.state.q2Selected.filter(i => i !== id);
                        e.currentTarget.classList.remove('selected');
                    } else {
                        this.state.q2Selected.push(id);
                        e.currentTarget.classList.add('selected');
                    }

                    if (this.state.q2Selected.length > 0) {
                        this.nextBtn.classList.remove('hidden');
                        this.nextBtn.innerText = `다 골랐어요 (${this.state.q2Selected.length}/${correctCount})`;
                    } else {
                        this.nextBtn.classList.add('hidden');
                    }
                });
            });
        },

        checkWhatMatchAnswer() {
            const step = this.state.q2MatchStep;
            const actualIdx = this.state.q2MatchOrder[step];
            const trial = this.state.trials[actualIdx];

            // Define correct IDs from truth (objIds or old objId)
            const correctIds = trial.env.objIds || [trial.env.objId];
            
            // Check if exactly all correct items are selected (ignoring order)
            const isCorrect = this.state.q2Selected.length === correctIds.length && 
                              correctIds.every(id => this.state.q2Selected.includes(id));
            
            if (isCorrect) {
                this.state.score++;
                this.state.q2MatchStepAttempts = 0;
                
                const hasActionStep = (this.config === this.configs.ep5 && this.state.selectedOption === 1);
                const isLastObjectStep = step === this.state.q2MatchOrder.length - 1;
                
                this.showCustomModal({
                    title: "잘 하셨어요!",
                    btnText: (!isLastObjectStep || hasActionStep) ? "다음 단계로" : "다음 질문으로",
                    callback: () => {
                        if (!isLastObjectStep || (hasActionStep && step < this.state.q2MatchOrder.length)) {
                            this.state.q2MatchStep++;
                            this.renderWhatQuestion();
                        } else {
                            this.state.currentQuestionIndex++;
                            this.showQuestion();
                        }
                    }
                });
            } else {
                this.state.q2MatchStepAttempts++;
                if (this.state.q2MatchStepAttempts === 3) {
                    this.showCustomModal({ title: "힌트", msg: "배경에서 우리가 클릭해서 조사했던 물건들을 떠올려 보세요.", btnText: "확인" });
                } else if (this.state.q2MatchStepAttempts < 5) {
                    this.showCustomModal({
                        title: "다시 한번 해볼까요?",
                        btnText: "다시 시도",
                        callback: () => {}
                    });
                } else {
                    // Final failure for this step - show correct objects grid
                    this.showCustomModal({
                        title: "해당 장소에서 발견한 물건은 다음과 같아요",
                        images: trial.objs.map(obj => ({
                            path: obj.img,
                            name: obj.name
                        })),
                        btnText: (!isLastObjectStep || hasActionStep) ? "다음 단계로" : "확인",
                        callback: () => {
                            this.state.q2MatchStepAttempts = 0;
                            if (!isLastObjectStep || (hasActionStep && step < this.state.q2MatchOrder.length)) {
                                this.state.q2MatchStep++;
                                this.renderWhatQuestion();
                            } else {
                                this.state.currentQuestionIndex++;
                                this.showQuestion();
                            }
                        }
                    });
                }
            }
        },

        renderWhenQuestion() {
            const optionsSource = this.state.opt2WhenSequence || this.state.opt1WhenSequence || this.config.whenSequence || this.state.trials;
            const maxSteps = optionsSource.length;
            
            let phaseNum = 3;
            if (this.config === this.configs.ep5) {
                if (this.state.selectedOption === 2) phaseNum = 7;
            }
            this.taskTitle.innerText = `질문 ${phaseNum}: 시간 기억 (${this.state.whenStep + 1}/${maxSteps})`;
            
            const historyHtml = this.state.correctWhenIds.map((id, index) => {
                const step = optionsSource.find(t => (t.id || t.env?.id) === id);
                const imgPath = step.img || step.env.bg;
                return `
                    <div class="history-item">
                        <div class="history-card" style="background-image: url('${imgPath}');"></div>
                        <span class="history-label">${this.ordinals[index]}</span>
                    </div>
                `;
            }).join('');

            const currentOrdinal = this.ordinals[this.state.whenStep];
            
            // Filter out already correctly selected locations to prevent duplicates
            const shuffledOptions = optionsSource
                .filter(t => !this.state.correctWhenIds.includes(t.id || t.env?.id))
                .sort(() => Math.random() - 0.5);

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    ${this.state.correctWhenIds.length > 0 ? `
                        <div class="history-strip">
                            ${historyHtml}
                        </div>
                    ` : ''}
                    <h2 class="question-text">${currentOrdinal} 방문했던 장소는 어디인가요?</h2>
                    <p class="instruction-text">아래 장소 중 순서에 맞는 곳을 선택하세요.</p>
                    <div class="place-strip">
                        ${shuffledOptions.map(t => {
                            const imgPath = t.img || t.env.bg;
                            const id = t.id || t.env.id;
                            return `
                                <div class="place-card" data-id="${id}" style="
                                    background-image: url('${imgPath}');
                                "></div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            const cards = this.screenContainer.querySelectorAll('.place-card');
            cards.forEach(card => {
                card.addEventListener('click', (e) => {
                    const selectedId = e.currentTarget.dataset.id;
                    const correctId = optionsSource[this.state.whenStep].id || optionsSource[this.state.whenStep].env.id;

                    if (selectedId === correctId) {
                        this.state.score++; 
                        this.state.correctWhenIds.push(selectedId);
                        this.state.whenStep++;
                        this.state.whenAttempts = 0; // Reset for next step

                        this.showCustomModal({
                            title: "잘 하셨어요!",
                            btnText: "다음 순서 고르기",
                            callback: () => {
                                if (this.state.whenStep < maxSteps) {
                                    this.renderWhenQuestion();
                                } else {
                                    this.state.currentQuestionIndex++;
                                    this.showQuestion();
                                }
                            }
                        });
                    } else {
                        this.state.whenAttempts++;
                        if (this.state.whenAttempts === 3 && (this.config.whenHint || optionsSource.hint)) {
                            this.showCustomModal({ title: "힌트", msg: this.config.whenHint || optionsSource.hint, btnText: "확인" });
                        } else if (this.state.whenAttempts < 5) {
                            this.showCustomModal({
                                title: "다시 한번 해볼까요?",
                                btnText: "다시 시도",
                                callback: () => { /* Ready for retry */ }
                            });
                        } else {
                            // 5 failed attempts - reveal answer
                            const correctCard = Array.from(cards).find(c => c.dataset.id === correctId);
                            if (correctCard) correctCard.classList.add('correct-highlight');

                            const correctImg = optionsSource[this.state.whenStep].img || optionsSource[this.state.whenStep].env.bg;
                            this.showCustomModal({
                                title: "이번 순서의 정답은 여기였어요",
                                img: correctImg,
                                btnText: "확인",
                                callback: () => {
                                    this.state.correctWhenIds.push(correctId);
                                    this.state.whenStep++;
                                    this.state.whenAttempts = 0; // Reset

                                    if (this.state.whenStep < maxSteps) {
                                        this.renderWhenQuestion();
                                    } else {
                                        this.state.currentQuestionIndex++;
                                        this.showQuestion();
                                    }
                                }
                            });
                        }
                    }
                });
            });
        },
        
        renderActionOrderQuestion() {
            const actions = this.config.actionSequence;
            const maxSteps = actions.length;
            
            this.taskTitle.innerText = `질문 8: 사건 순서 기억 (${this.state.actionStep + 1}/${maxSteps})`;
            this.updateProgress(90);

            const historyHtml = this.state.correctActionIds.map((id, index) => {
                const action = actions.find(a => a.id === id);
                return `
                    <div class="history-item">
                        <div class="history-card text-card">
                            ${action.text}
                        </div>
                        <span class="history-label">${this.ordinals[index]}</span>
                    </div>
                `;
            }).join('');

            const availableActions = actions
                .filter(a => !this.state.correctActionIds.includes(a.id))
                .sort(() => Math.random() - 0.5);

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <div class="history-strip">
                        ${historyHtml}
                    </div>
                    <h2 class="question-text">오늘 겪은 사건들의 순서는 어떻게 되나요?</h2>
                    <p class="instruction-text">발생한 순서대로 아래 사건을 선택하세요.</p>
                    <div class="text-options-grid">
                        ${availableActions.map(a => `
                            <button class="text-option-btn action-btn" data-id="${a.id}">${a.text}</button>
                        `).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            
            this.screenContainer.querySelectorAll('.action-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const selectedId = e.currentTarget.dataset.id;
                    const correctId = actions[this.state.actionStep].id;

                    if (selectedId === correctId) {
                        this.state.score++;
                        this.state.correctActionIds.push(selectedId);
                        this.state.actionStep++;
                        
                        if (this.state.actionStep < maxSteps) {
                            this.renderActionOrderQuestion();
                        } else {
                            this.showCustomModal({
                                title: "모든 순서를 완벽하게 맞추셨어요!",
                                btnText: "결과 확인하기",
                                callback: () => this.showResults()
                            });
                        }
                    } else {
                        this.state.actionStepAttempts = (this.state.actionStepAttempts || 0) + 1;
                        if (this.state.actionStepAttempts === 3 && this.config.actionHint) {
                            this.showCustomModal({ title: "힌트", msg: this.config.actionHint, btnText: "확인" });
                        } else if (this.state.actionStepAttempts < 5) {
                            this.showCustomModal({
                                title: "순서가 조금 틀린 것 같아요",
                                btnText: "다시 한번 떠올려보기"
                            });
                        } else {
                            const correctAction = actions[this.state.actionStep];
                            this.showCustomModal({
                                title: "이번 순서의 정답은 다음과 같아요",
                                msg: correctAction.text,
                                btnText: "확인",
                                callback: () => {
                                    this.state.actionStepAttempts = 0;
                                    this.state.correctActionIds.push(correctAction.id);
                                    this.state.actionStep++;
                                    if (this.state.actionStep < maxSteps) {
                                        this.renderActionOrderQuestion();
                                    } else {
                                        this.showResults();
                                    }
                                }
                            });
                        }
                    }
                });
            });
        },

        handleAnswer(isCorrect) {
            if (isCorrect) {
                this.state.score++;
                this.showFeedback(true);
            } else {
                this.showFeedback(false);
            }
        },

        showFeedback(isCorrect, callback) {
            const feedbackOverlay = document.createElement('div');
            feedbackOverlay.className = `feedback-overlay fade-in ${isCorrect ? 'correct' : 'incorrect'}`;
            feedbackOverlay.innerHTML = isCorrect ? '<span>✓</span>' : '<span>✗</span>';
            document.body.appendChild(feedbackOverlay);

            setTimeout(() => {
                feedbackOverlay.remove();
                if (callback) {
                    callback();
                } else {
                    this.state.currentQuestionIndex++;
                    if (this.state.currentQuestionIndex < this.state.totalQuestions) {
                        this.showQuestion();
                    } else {
                        this.showResults();
                    }
                }
            }, 1000);
        },

        showResults() {
            this.updateProgress(100);
            this.taskTitle.innerText = "훈련 완료";
            this.nextBtn.classList.add('hidden');
            
            if (this.state.selectedOption === 3) {
                this.renderPuzzleReward();
            } else {
                this.screenContainer.innerHTML = `
                    <div class="start-screen fade-in">
                        <h1 class="start-title" style="font-size: 2.5rem; margin-bottom: 40px; color: white; -webkit-text-fill-color: white; background: none;">오늘 하루를 다 기억해냈다!</h1>
                        <div style="font-size: 1.2rem; color: var(--text-dim); margin-bottom: 50px;">
                            축하합니다! 모든 에피소드 기억 훈련 단계를 성공적으로 마쳤습니다.
                        </div>
                        <button id="end-btn" class="primary-btn">훈련 종료</button>
                    </div>
                `;
                document.getElementById('end-btn').addEventListener('click', () => {
                    alert("훈련이 종료되었습니다. 수고하셨습니다!");
                    location.reload();
                });
            }
        },

        renderPuzzleReward() {
            const correctCount = this.state.puzzleResults.filter(r => r).length;
            const isAllCorrect = correctCount === 8;

            let mainMsg, subMsg;
            if (isAllCorrect) {
                mainMsg = "기억의 조각들이 모여 퍼즐이 완성되었습니다!";
                subMsg = "오늘 하루를 완벽하게 기억해낸 결과예요.";
            } else {
                mainMsg = "기억 조각이 조금 부족해요.";
                subMsg = "다음에 다시 도전해 보아요!";
            }

            this.screenContainer.innerHTML = `
                <div class="puzzle-reward-screen fade-in">
                    <h1 class="puzzle-reward-title">${mainMsg}</h1>
                    <p class="puzzle-reward-subtitle">${subMsg}</p>
                    
                    <div class="reward-visual-container">
                        ${isAllCorrect ? `
                            <div class="chest-3d" id="treasure-chest">
                                <!-- Body -->
                                <div class="chest-side chest-front">
                                    <div class="chest-lock-plate">
                                        <div class="keyhole"></div>
                                    </div>
                                </div>
                                <div class="chest-side chest-back"></div>
                                <div class="chest-side chest-left"></div>
                                <div class="chest-side chest-right"></div>
                                <div class="chest-side chest-bottom"></div>
                                
                                <!-- Domed Lid -->
                                <div class="chest-lid-group">
                                    <div class="lid-side lid-left"></div>
                                    <div class="lid-side lid-right"></div>
                                    <div class="lid-segment seg-1"></div>
                                    <div class="lid-segment seg-2"></div>
                                    <div class="lid-segment seg-3"></div>
                                    <div class="lid-segment seg-4"></div>
                                    <div class="lid-segment seg-5"></div>
                                    <div class="lid-segment seg-6"></div>
                                    <div class="lid-segment seg-7"></div>
                                </div>

                                <div class="chest-inner-glow"></div>
                            </div>

                            <div class="reward-card-wrapper">
                                <div class="reward-card">
                                    <img src="assets/puzzle/5puzzle/puzzle1.png" alt="Reward Puzzle">
                                </div>
                            </div>
                        ` : `
                            <div class="silhouette-wrapper">
                                <div class="silhouette-card">
                                    <div class="silhouette-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                                    </div>
                                    <p style="color: rgba(255,255,255,0.3); font-weight: 700;">LOCKED</p>
                                </div>
                            </div>
                        `}
                    </div>

                    ${!isAllCorrect ? `
                        <div class="score-display">
                            현재 점수: <span class="highlight-score">${correctCount}</span> / 8
                        </div>
                    ` : ''}

                    <button id="end-btn" class="primary-btn" style="margin-top: 50px;">훈련 종료</button>
                </div>
            `;

            if (isAllCorrect) {
                const chest = document.getElementById('treasure-chest');
                // Auto-open sequence
                setTimeout(() => {
                    if (chest) chest.classList.add('open');
                }, 1000);

                chest.addEventListener('click', () => {
                    chest.classList.toggle('open');
                });
            }

            document.getElementById('end-btn').addEventListener('click', () => {
                alert("훈련이 종료되었습니다. 수고하셨습니다!");
                location.reload();
            });
        },

        handleNext() {
            if (this.state.phase === 'encoding') {
                this.state.currentSubPhase++;
                this.showEncodingStep();
            } else if (this.state.phase === 'testing') {
                if (this.state.selectedOption === 3) {
                    // Handled directly inside renderers for stability
                    return;
                }
                const questionType = this.config.questionFlow[this.state.currentQuestionIndex];
                if (questionType === 'what') {
                    if (this.state.selectedOption === 1) {
                        this.checkWhatMatchAnswer();
                    }
                    // Opt 2 What (Q1, Q2) uses inline listeners, no handleNext needed
                } else if (questionType === 'where_opt2') {
                    this.checkOpt2WhereAnswer();
                } else if (questionType === 'where') {
                    // Ep 5 Where (Car/NotVisited) uses inline listeners or checkOpt2WhereAnswer? 
                    // EP5 Option 1 uses handleAnswer/showFeedback.
                    // For EP5 Option 2 Where (Q6, Q7), it uses renderWhereQuestion's inline listeners.
                }
            }
        }
    };

    // Add CSS for feedback overlay dynamically
    const style = document.createElement('style');
    style.textContent = `
        .feedback-overlay {
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            display: flex; justify-content: center; align-items: center;
            z-index: 1000; font-size: 10rem; pointer-events: none;
        }
        .feedback-overlay.correct { color: var(--success-color); background: rgba(16, 185, 129, 0.1); }
        .feedback-overlay.incorrect { color: var(--error-color); background: rgba(239, 68, 68, 0.1); }
    `;
    document.head.appendChild(style);

    app.init();
});

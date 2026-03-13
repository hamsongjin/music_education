// common wrong answer
const commonWrongAnswer1 = `<div class="quiz-popup">
   <div class="quiz-popup__cont">
      <div class="quiz-popup__wrong-txt">
         <img src="./images/wrong-txt.png" alt="X">
      </div>
      <p class="quiz-popup__bigtxt yellow--txt-shadow font146">다시 생각해 보세요.</p>
   </div>
</div>`;
const commonWrongAnswer2 = `<div class="quiz-popup">
   <div class="quiz-popup__cont">
      <div class="quiz-popup__wrong-txt">
         <img src="./images/wrong-txt.png" alt="X">
      </div>
      <p class="quiz-popup__bigtxt yellow--txt-shadow">
         오답입니다.<br>정답을 확인해보세요.
      </p>
   </div>
</div>`;

// ****** 퀴즈1 ****** 
// 퀴즈1 1 오답
const wrongAnswer1_1 = `<div class="quiz-popup">
   <div class="quiz-popup__cont">
      <div class="quiz-popup__wrong-txt">
         <img src="./images/wrong-txt.png" alt="X">
      </div>
      <p class="quiz-popup__smalltxt">
         빈칸에 들어갈 음악 요소는<br>서로 다른 음을 이어주는 역할을 하는 것으로,<br>이음줄이 적절합니다.<br>
         가창 시 두 음을 자연스럽게 연결하여 불러보세요!
      </p>
      <div class="quiz-popup__bt-wrap">
         <button class="quiz__close-bt">
               <img src="./images/close-bt.png" alt="닫기">
         </button>
         <div class="quiz-popup__click finger">
               <img src="./images/finger.png" alt="클릭 유도">
         </div>
      </div>
   </div>
</div>`;
// 퀴즈1 1 정답
const correctAnswer1_1 = `<div class="quiz-popup">
   <div class="quiz-popup__cont">
      <div class="quiz-popup__correct-txt">
         <img src="./images/correct-txt.png" alt="O">
      </div>
      <p class="quiz-popup__bigtxt yellow--txt-shadow">
         정답입니다.
      </p>
      <p class="quiz-popup__smalltxt font45">
         빈칸에 들어갈 음악 요소는<br>서로 다른 음을 이어주는 역할을 하는 것으로, 이음줄이 적절합니다.<br>
         가창 시 두 음을 자연스럽게 연결하여 불러보세요!
      </p>
      <div class="quiz-popup__bt-wrap">
         <button class="quiz__close-bt">
               <img src="./images/close-bt.png" alt="닫기">
         </button>
         <div class="quiz-popup__click finger">
               <img src="./images/finger.png" alt="클릭 유도">
         </div>
      </div>
   </div>
</div>`;
const hint1_1 = `<div class="hint">
   <div class="hint__cont">
      붙임줄은 높이가 같은 2개 이상의 음을 연결한 줄로,<br>
      연결된 음표들의 총 길이만큼 연주하도록 하는 것입니다.<br>
      이음줄은 높이가 다른 2개 이상의 음을 연결한 줄로,<br>
      음을 부드럽게 이어서 연주하도록 하는 음악 요소입니다.
   </div>
   <div class="hint__bt-wrap">
      <button class="quiz__close-bt"><img src="./images/close-bt.png" alt="닫기"></button>
      <div class="hint__click finger">
         <img src="./images/finger.png" alt="클릭 유도">
      </div>
   </div>
</div>`;

// 퀴즈1 2 오답
const wrongAnswer1_2 = `<div class="quiz-popup">
<div class="quiz-popup__cont">
   <div class="quiz-popup__correct-txt">
      <img src="./images/correct-txt.png" alt="O">
   </div>
   <p class="quiz-popup__bigtxt yellow--txt-shadow">
      정답입니다.
   </p>
   <p class="quiz-popup__smalltxt font45">
      빈칸에 들어갈 음악 요소는<br>서로 다른 음을 이어주는 역할을 하는 것으로, 이음줄이 적절합니다.<br>
      가창 시 두 음을 자연스럽게 연결하여 불러보세요!
   </p>
   <div class="quiz-popup__bt-wrap">
      <button class="quiz__close-bt">
            <img src="./images/close-bt.png" alt="닫기">
      </button>
      <div class="quiz-popup__click finger">
            <img src="./images/finger.png" alt="클릭 유도">
      </div>
   </div>
</div>
</div>`;
// 퀴즈1 2 정답
const correctAnswer1_2 = `<div class="quiz-popup">
   <div class="quiz-popup__cont">
      <div class="quiz-popup__correct-txt">
         <img src="./images/correct-txt.png" alt="O">
      </div>
      <p class="quiz-popup__bigtxt yellow--txt-shadow">
         정답입니다.
      </p>
      <p class="quiz-popup__smalltxt font45">
         2번 빈칸이 있는 마디에서 빈칸을 제외한 음표의 길이는<br>
         기준박인 4분 음표가 3개이므로 3박입니다.<br>
         4분의 4박자를 기준으로 모자란 1박을 완성하기 위해서는<br>
         빈칸에 4분쉼표가 들어가야 합니다.
      </p>
      <div class="quiz-popup__bt-wrap">
         <button class="quiz__close-bt">
               <img src="./images/close-bt.png" alt="닫기">
         </button>
         <div class="quiz-popup__click finger">
               <img src="./images/finger.png" alt="클릭 유도">
         </div>
      </div>
   </div>
</div>`;
const hint1_2 = `<div class="hint">
   <div class="hint__cont">
      쉼표와 음표의 길이를 합쳐 한 마디의 박의 수를 완성해야 합니다.
   </div>
   <div class="hint__bt-wrap">
      <button class="quiz__close-bt"><img src="./images/close-bt.png" alt="닫기"></button>
      <div class="hint__click finger">
         <img src="./images/finger.png" alt="클릭 유도">
      </div>
   </div>
</div>`

// ****** 퀴즈2 ******
// 퀴즈2 1 오답
const wrongAnswer2_1 = `<div class="quiz-popup">
   <div class="quiz-popup__cont">
      <div class="quiz-popup__wrong-txt">
         <img src="./images/wrong-txt.png" alt="X">
      </div>
      <p class="quiz-popup__smalltxt">
         진도 아리랑은 육자배기토리를 사용하여<br>
         떠는 소리, 평으로 내는 소리, 꺾는 소리 등의<br>
         시김새를 사용하는 것이 특징입니다.<br>
         표시된 시김새 표현은 그 중 떠는 소리를 나타냅니다.
      </p>
      <div class="quiz-popup__bt-wrap">
         <button class="quiz__close-bt">
               <img src="./images/close-bt.png" alt="닫기">
         </button>
         <div class="quiz-popup__click finger">
               <img src="./images/finger.png" alt="클릭 유도">
         </div>
      </div>
   </div>
</div>`;
// 퀴즈2 1 정답
const correctAnswer2_1 = `
<div class="quiz-popup">
      <div class="quiz-popup__cont">
         <div class="quiz-popup__correct-txt">
            <img src="./images/correct-txt.png" alt="O">
         </div>
         <p class="quiz-popup__bigtxt yellow--txt-shadow">
            정답입니다.
         </p>
         <p class="quiz-popup__smalltxt font45">
            진도 아리랑은 육자배기토리를 사용하여<br>
            떠는 소리, 평으로 내는 소리, 꺾는 소리 등의<br>
            시김새를 사용하는 것이 특징입니다.<br>
            표시된 시김새 표현은 그 중 떠는 소리를 나타냅니다.
         </p>
         <div class="quiz-popup__bt-wrap">
            <button class="quiz__close-bt">
                  <img src="./images/close-bt.png" alt="닫기">
            </button>
            <div class="quiz-popup__click finger">
                  <img src="./images/finger.png" alt="클릭 유도">
            </div>
         </div>
      </div>
</div>`;
const hint2_1 = `<div class="hint">
   <div class="hint__cont">
      기호가 위, 아래로 움직이는 파형을 나타내고 있네요.<br>
      어떤 소리를 표현한 기호일지 직접 소리를 내보며 생각해보세요!
   </div>
   <div class="hint__bt-wrap">
      <button class="quiz__close-bt"><img src="./images/close-bt.png" alt="닫기"></button>
      <div class="hint__click finger">
         <img src="./images/finger.png" alt="클릭 유도">
      </div>
   </div>
</div>`;
// 퀴즈2 2 오답
const wrongAnswer2_2 = `<div class="quiz-popup">
   <div class="quiz-popup__cont">
      <div class="quiz-popup__wrong-txt">
         <img src="./images/wrong-txt.png" alt="X">
      </div>
      <p class="quiz-popup__smalltxt">
         진도 아리랑은 육자배기토리를 사용하여<br>
         떠는 소리, 평으로 내는 소리, 꺾는 소리 등의<br>
         시김새를 사용하는 것이 특징입니다.<br>
         표시된 시김새 표현은 그 중 꺾는 소리를 나타냅니다.
      </p>
      <div class="quiz-popup__bt-wrap">
         <button class="quiz__close-bt">
               <img src="./images/close-bt.png" alt="닫기">
         </button>
         <div class="quiz-popup__click finger">
               <img src="./images/finger.png" alt="클릭 유도">
         </div>
      </div>
   </div>
</div>`;

// 퀴즈2 2 정답
const correctAnswer2_2 = `<div class="quiz-popup">
   <div class="quiz-popup__cont">
      <div class="quiz-popup__correct-txt">
         <img src="./images/correct-txt.png" alt="O">
      </div>
      <p class="quiz-popup__bigtxt yellow--txt-shadow">
         정답입니다.
      </p>
      <p class="quiz-popup__smalltxt font45">
         진도 아리랑은 육자배기토리를 사용하여<br>
         떠는 소리, 평으로 내는 소리, 꺾는 소리 등의<br>
         시김새를 사용하는 것이 특징입니다.<br>
         표시된 시김새 표현은 그 중 떠는 소리를 나타냅니다.
      </p>
      <div class="quiz-popup__bt-wrap">
         <button class="quiz__close-bt">
               <img src="./images/close-bt.png" alt="닫기">
         </button>
         <div class="quiz-popup__click finger">
               <img src="./images/finger.png" alt="클릭 유도">
         </div>
      </div>
   </div>
</div>`; 
const hint2_2 = `<div class="hint">
   <div class="hint__cont">
      시김새의 기호처럼<br>
      본음 위의 꾸밈음을 빠르게 내려서 노래하면<br>
      어떤 소리를 낼지 직접 노래하며 생각해 보세요!
   </div>
   <div class="hint__bt-wrap">
      <button class="quiz__close-bt"><img src="./images/close-bt.png" alt="닫기"></button>
      <div class="hint__click finger">
         <img src="./images/finger.png" alt="클릭 유도">
      </div>
   </div>
</div>`;

const continuePopup = `<div class="popup continue-popup">
<div class="popup__txt">
    <p class="font70">이전 학습이력이 있습니다.</p>
    <p class="popup__highlight-txt">
        이어서 학습하시겠습니까?
    </p>
</div>
<div class="popup__bt-wrap">
    <button class="popup__bt popup__continue-bt purple--bt">이어서 하기</button>
    <button class="popup__bt popup__replay-bt orange--bt">처음부터 다시하기</button>
    <div class="popup__click-finger1 finger">
        <img src="./images/finger.png" alt="클릭 유도">
    </div>
    <div class="popup__click-finger2 finger">
        <img src="./images/finger.png" alt="클릭 유도">
    </div>
</div>
</div>`;
const replayPopup = `<div class="popup replay-popup"> 
<div class="popup__txt">
    다시 학습하시겠습니까?
</div>
<div class="popup__bt-wrap">
    <button class="popup__bt purple--bt popup__replay-bt">예</button>
    <button class="popup__bt orange--bt popup__replay-no-bt">아니요</button>
    <div class="popup__click-finger1 finger">
        <img src="./images/finger.png" alt="클릭 유도">
    </div>
    <div class="popup__click-finger2 finger">
        <img src="./images/finger.png" alt="클릭 유도">
    </div>
</div>
</div>`;
const finishPopup = `<div class="popup finish-popup">
<div class="popup__txt">
    학습을 종료하시겠습니까?
</div>
<div class="popup__bt-wrap">
    <button class="popup__bt purple--bt finish__yes">예</button>
    <button class="popup__bt orange--bt finish__no">아니요</button>
    <div class="popup__click-finger1 finger">
        <img src="./images/finger.png" alt="클릭 유도">
    </div>
    <div class="popup__click-finger2 finger">
        <img src="./images/finger.png" alt="클릭 유도">
    </div>
</div>
</div>`;
const narrationPopup1 = `<div class="narration-popup">
<div class="narration__character">
    <img src="./images/narration-character.png" alt="선생님">
</div>
<div class="narration__txt">
    음악을 듣고 빈칸에<br>어떤 음악 요소가 들어갈지<br>생각해 보세요!
</div>
</div>`;

const narrationPopup2 = `<div class="narration-popup">
<div class="narration__character">
    <img src="./images/narration-character.png" alt="선생님">
</div>
<div class="narration__txt">
    완성된 악보로 노래를<br>다시 한번 들어보세요!
</div>
</div>`


const popupData = {
   quiz1:  {
      wrong: wrongAnswer1_1,
      correct: correctAnswer1_1,
      hint: hint1_1
   },
   quiz2: {
      wrong: wrongAnswer1_2,
      correct: correctAnswer1_2,
      hint: hint1_2
   },
   quiz3: {
      wrong: wrongAnswer2_1,
      correct: correctAnswer2_1,
      hint: hint2_1
   },
   quiz4: {
      wrong: wrongAnswer2_2,
      correct: correctAnswer2_2,
      hint: hint2_2
   },
   continue: continuePopup,
   replay: replayPopup,
   finish: finishPopup,
   narration1: narrationPopup1,
   narration2: narrationPopup2,
   commonWrong1: commonWrongAnswer1,
   commonWrong2: commonWrongAnswer2
}
class ClassPlay {
   constructor(id) {
      this.id = id;
      this.targetAudio = $(`#${this.id}-music`).get(0); // 오디오 요소 가져오기
      this.currentTime = 0; // 현재 재생 시간 초기화
      this.duration = 0; // 오디오 길이 초기화
      this.updateProgress = null; // 진행 상태 업데이트를 위한 timeout 변수
      this.percentage=0;
   }

   // 오디오 재생 메서드
   playMp3() {
      if (this.targetAudio) {
         this.targetAudio.play()
            .then(() => {
               this.duration = this.targetAudio.duration; // 오디오 길이 가져오기
               this.startUpdateProgress(); // 진행 상태 업데이트 시작
            })
            .catch((error) => {
               console.error('오디오 재생 실패:', error);
            });
      } else {
         console.error('해당 오디오 요소를 찾을 수 없습니다:', this.id);
      }
   }

   // 오디오 일시 정지 메서드
   pauseMp3() {
      if (this.targetAudio) {
         if (!this.targetAudio.paused) { // 오디오가 재생 중인지 확인
            this.targetAudio.pause(); // 오디오 일시 정지
            this.stopUpdateProgress(); // 진행 상태 업데이트 중단
            console.log("오디오가 일시 정지되었습니다.");
         } else {
            console.log("오디오는 이미 일시 정지 상태입니다.");
         }
      } else {
         console.error('해당 오디오 요소를 찾을 수 없습니다:', this.id);
      }
   }
   // 오디오 다시 실행
   replayMp3() {
      if (this.targetAudio) {
          // 오디오 정지
          this.targetAudio.pause(); 
          this.targetAudio.currentTime = 0; // 재생 위치를 처음으로
          $('section.active .player__progress-bar').css({ width: '0%' }); // 진행 상태 초기화
          this.stopUpdateProgress(); // 진행 상태 업데이트 중단
  
          // 오디오 다시 재생
          this.playMp3();
          console.log('오디오 다시 실행');
      } else {
          console.error('오디오 요소를 찾을 수 없습니다.');
      }
  }
  resetMp3() {
      if(this.targetAudio) {
         if(!this.targetAudio.paused) {
            this.targetAudio.pause();
            this.targetAudio.currentTime = 0;
            $('section.active .player__progress-bar').css({width: '0%'});
            this.stopUpdateProgress();
            console.log('오디오는 이미 일시 정지 상태입니다.')
         } else {
            console.log('오디오 리셋');
         }

      } else {
         console.log('오디오 요소를 찾을 수 없습니다.')
      }
  }
   // 진행 상태 업데이트 시작 메서드
   startUpdateProgress() {
      const update = () => {
         if (this.targetAudio) {
           
            this.currentTime = this.targetAudio.currentTime; // 현재 재생 시간 가져오기
            this.percentage = (this.currentTime / this.duration) * 100; // 진행 퍼센트 계산
            // console.log(`Progress: ${percentage.toFixed(2)}%`);
            // console.log(`Current Time: ${this.currentTime.toFixed(2)}s`);
            
            $(`section.active .player__progress-bar`).css({width: `${this.percentage}%`})
            // 재귀적으로 업데이트
            this.updateProgress = setTimeout(update, 1000);
         }
      };
      update(); // 첫 업데이트 실행
      console.log('오디오 재생 실행.');
   };

   // 진행 상태 업데이트 중단 메서드
   stopUpdateProgress = () => {
      clearTimeout(this.updateProgress); // setTimeout 중단
      console.log('오디오 재생 중단.');
   };
  
   run() {
      $(this.targetAudio).on('ended', () => {
         // 일시 정지 버튼 숨기기 및 재생 버튼 표시
         $('section.active .player__pause-bt').css({ display: 'none' }).siblings().css({ display: 'block' });
         $('section.active .player__progress-bar').css({width: '0%'})
         $(`section.active .footer-bt-wrap`).addClass('active');
         // 타이머 정리
         if (this.updateProgress) {
            clearTimeout(this.updateProgress);
            this.updateProgress = null;
         }
   
         console.log('오디오 재생 종료 및 타이머 정리 완료.');
      });
   }
}

const firstClassMusic1 = new ClassPlay('first-class');
firstClassMusic1.run();
const firstClassMusic2 = new ClassPlay('first-class-quiz1');
firstClassMusic2.run();
const firstClassMusic3 = new ClassPlay('first-class1');
firstClassMusic3.run();
const firstClassMusic4 = new ClassPlay('first-class-quiz2');
firstClassMusic4.run();

const secondClassMusic1 = new ClassPlay('second-class');
secondClassMusic1.run();
const secondClassMusic2 = new ClassPlay('second-class-quiz1');
secondClassMusic2.run();
const secondClassMusic3 = new ClassPlay('second-class2');
secondClassMusic3.run();
const secondClassMusic4 = new ClassPlay('second-class-quiz2');
secondClassMusic4.run();


class ClassVideo {
   constructor(id) {
      this.id = id;
      this.targetVideo = $(`#${this.id} video`).get(0);
      this.currentTime = 0;
      this.updateProgress = null;
   }
   playMp3() {
      if (this.targetVideo) {
         this.targetVideo.play().then(()=>{
            this.startUpdateProgress();
         }).catch((error) => {
               console.error('오디오 재생 실패:', error);
            });
      } else {
         console.error('해당 오디오 요소를 찾을 수 없습니다:', this.id);
      }
   }
   pauseMp3() {
      if (this.targetVideo) {
         this.targetVideo.pause(); // 오디오 일시 정지
         this.stopUpdateProgress(); // 진행 상태 업데이트 중단
      } else {
         console.error('해당 오디오 요소를 찾을 수 없습니다:', this.id);
      }
   }
   replayMp3() {
      this.stopUpdateProgress();
      this.currentTime = 0;
      this.updateProgress = null;
      this.playMp3()
   }
   // 진행 상태 업데이트 시작 메서드
   startUpdateProgress() {
      const update = () => {
         if (this.targetVideo) {
            this.currentTime = this.targetVideo.currentTime; // 현재 재생 시간 가져오기
            
            // 재귀적으로 업데이트
            this.updateProgress = setTimeout(update, 1000);
         }
      };
      update(); // 첫 업데이트 실행
      console.log('오디오 재생 실행.');
   };
   // 진행 상태 업데이트 중단 메서드
   stopUpdateProgress = () => {
      clearTimeout(this.updateProgress); // setTimeout 중단
      console.log('오디오 재생 중단.');
   };
}
const firstFinal = new ClassVideo('first-class-final');
const secondFinal = new ClassVideo('second-class-final');

class Narration {
   constructor(id) {
      this.id = id;
      this.targetAudio = $(`#${id}-audio`).get(0);
   }
   audioPlay() {
      if(this.targetAudio) {
         this.targetAudio.play().catch((error) => {
            console.error('오디오 재생 실패:', error);
         });
      } else {
         console.error('해당 오디오 요소를 찾을 수 없습니다:', this.id);

      }
   }
   run(hidePopupFc) {
      return new Promise((resolve) => {
         $(`#${this.id}-audio`).on('ended', () => {
            setTimeout(() => {
               if (hidePopupFc) hidePopupFc();
               resolve(); // 재생 완료 후 Promise를 해결
            }, 1000);
         });
      });
      // $(`#${this.id}`).on('ended', ()=> {
      //    setTimeout(()=>{
      //       hidePopupFc();
      //    }, 1000);
      // })
   }
}
const handleCurrentNav = (id) => {
   let currentNav = {
      'activity-info': 'info',
      'first-class': 'first_class',
      'first-class-quiz1': 'first_class',
      'first-class1': 'first_class',
      'first-class-quiz2': 'first_class',
      'first-class-final': 'first_class',
      'second-class': 'second_class',
      'second-class-quiz1':'second_class',
      'second-class2':'second_class',
      'second-class-quiz2' : 'second_class',
      'second-class-final': 'second_class',
      'activity-finish' :'activity_finish'
   }
   if(!$('header').hasClass('active') && id !== 'intro') {
      $('header').addClass('active');
   }
   $(`header nav ul li.${currentNav[id]}`).addClass('active').siblings().removeClass('active');
}
const audioPlay = (id) => {
   console.log('play id', id)
   switch(id) {
      case 'first-class': 
         firstClassMusic1.playMp3(); break;
      case 'first-class1': 
         firstClassMusic3.playMp3(); break;
      case 'first-class-quiz1': 
         firstClassMusic2.playMp3(); break;
      case 'first-class-quiz2': 
         firstClassMusic4.playMp3(); break;
      case 'second-class':
         secondClassMusic1.playMp3(); break;
      case 'second-class2':
         secondClassMusic3.playMp3(); break;
      case 'second-class-quiz1': 
         secondClassMusic2.playMp3(); break;
      case 'second-class-quiz2': 
         secondClassMusic4.playMp3(); break;
      case 'first-class-final':
         firstFinal.playMp3(); break;
      case 'second-class-final':
         secondFinal.playMp3(); break;
   } 
}
const audioPause = (id) => {
   switch(id) {
      case 'first-class': 
         firstClassMusic1.pauseMp3(); break;
      case 'first-class1': 
         firstClassMusic3.pauseMp3(); break;
      case 'first-class-quiz1': 
         firstClassMusic2.pauseMp3(); break;
      case 'first-class-quiz2': 
         firstClassMusic4.pauseMp3(); break;
      case 'second-class':
         secondClassMusic1.pauseMp3(); break;
      case 'second-class2':
         secondClassMusic3.pauseMp3(); break;
      case 'second-class-quiz1': 
         secondClassMusic2.pauseMp3(); break;
      case 'second-class-quiz2': 
         secondClassMusic4.pauseMp3(); break;
      case 'first-class-final':
         firstFinal.pauseMp3(); break;
      case 'second-class-final':
         secondFinal.pauseMp3(); break;
   }
}
const audioReset = (id) => {
   console.log('reset id: ', id)
   switch(id) {
      case 'first-class': 
         firstClassMusic1.resetMp3(); break;
      case 'first-class1': 
         firstClassMusic3.resetMp3(); break;
      case 'first-class-quiz1': 
         firstClassMusic2.resetMp3(); break;
      case 'first-class-quiz2': 
         firstClassMusic4.resetMp3(); break;
      case 'second-class':
         secondClassMusic1.resetMp3(); break;
      case 'second-class2':
         secondClassMusic3.resetMp3(); break;
      case 'second-class-quiz1': 
         secondClassMusic2.resetMp3(); break;
      case 'second-class-quiz2': 
         secondClassMusic4.resetMp3(); break;
      case 'first-class-final':
         firstFinal.pauseMp3(); break;
      case 'second-class-final':
         secondFinal.pauseMp3(); break;
   }
}
const audioReplay = (id) => {
   switch(id) {
      case 'first-class': 
         firstClassMusic1.replayMp3(); break;
      case 'first-class1': 
         firstClassMusic3.replayMp3(); break;
      case 'first-class-quiz1': 
         firstClassMusic2.replayMp3(); break;
      case 'first-class-quiz2': 
         firstClassMusic4.replayMp3(); break;
      case 'second-class':
         secondClassMusic1.replayMp3(); break;
      case 'second-class2':
         secondClassMusic3.replayMp3(); break;
      case 'second-class-quiz1': 
         secondClassMusic2.replayMp3(); break;
      case 'second-class-quiz2': 
         secondClassMusic4.replayMp3(); break;
      case 'first-class-final':
         firstFinal.replayMp3(); break;
      case 'second-class-final':
         secondFinal.replayMp3(); break;
   }
}
const stopAllAudio = () => {
   console.log('all stop')
   $('audio').each(function () {
       this.pause();            
       this.currentTime = 0;    
   });
   $('.player__play-bt').css({display: 'block'}).siblings().css({display: 'none'});
};
class MusicClass {
   constructor(id, answerData) {
      this.id = id;
      this.answerData = answerData;
      this.quizData = {
         quiz1: '',
         quiz2: '',
         quiz3: '',
         quiz4: ''
      }
      this.failureCnt = 0;
      this.isSuccess = {
         quiz1: false,
         quiz2: false,
         quiz3: false,
         quiz4: false
      };
   }
   // 팝업 열기
   showPopup (popup) {
      if(!$('main .popup-overlay').hasClass('active')) {
         $('main .popup-overlay').addClass('active');
      }
      if(popup !== '') {
         $('main .popup-overlay').html(popup);
      } else {
         $('main .popup-overlay').addClass('null-overlay');
      }
      $('body').addClass('no-scroll');
      
   }
   // 팝업 닫기
   hidePopup() {
      if($('main .popup-overlay').hasClass('active')) {
         $('main .popup-overlay').removeClass('active');
      }
      if($('main .popup-overlay').hasClass('null-overlay')){
         $('main .popup-overlay').removeClass('null-overlay')
      }
      $('main .popup-overlay').html('');
      $('body').removeClass('no-scroll');
      
   }
   // 화면 전환
   nextSection(id) {
      const nextSecId = $(`section#${id}`).next('section').prop('id'); 
      const isLastSec = $(`section#${id}`).next('section').length === 0;
      if(id !== 'activity-info') {
         localStorage.setItem('finishLevel', nextSecId);
      } else {
         localStorage.setItem('finishLevel', id);

      }
      if(!isLastSec) {
         $(`section#${id}`).removeClass('active').next().addClass('active');
      }
      // nav
      handleCurrentNav(nextSecId);
      // 재생 중인 음원 리셋
      audioReset(id); 
      // popup
      switch(nextSecId) {
         case 'first-class': 
         case 'second-class':
         case 'first-class1':
         case 'second-class2':
            this.showPopup(popupData.narration1); 
            break;
         case 'first-class-quiz1':
         case 'first-class-quiz2':
         case 'second-class-quiz1':
         case 'second-class-quiz2':
         case 'activity-finish':
            this.showPopup('');
            break;
         case 'first-class-final': 
         case 'second-class-final': 
            this.showPopup(popupData.narration2)
            break;
      }
      if(nextSecId !=='activity-info') {
         const narration = new Narration(nextSecId);
         narration.audioPlay();
         narration.run(this.hidePopup);
      }
   }
   run() {
      
      // 시작하기 버튼 클릭 시
      $('.intro__bt').on('click', ()=> {
         this.nextSection('intro')
         // this.activeNav('info');
         const video = $('#activity-video').get(0);
         video.muted = false; 
         video.play().catch((error) => {
            console.error('비디오 재생 실패:', error);
         });

      });
      // 활동안내 영상 끝나면 다음 섹션으로 이동
      $('#activity-video').on('ended', ()=>{
         // this.activeNav('first_class');
         setTimeout(()=>{
            this.showPopup(popupData.narration1);
            const currentSecId = $('section.active').prop('id');
            this.nextSection(currentSecId);
         }, 1000)
        
      })
      // 재생버튼 클릭 시
      $('.player__play-bt').on('click', (e)=>{
         const targetElement = $(e.target);
         targetElement.css({display: 'none'}).siblings().css({display: 'block'});

         const targetMusic = targetElement.closest('section').prop('id');
         if(targetMusic === 'activity-finish') {
            const parentElemIndex = targetElement.closest('.activity__cont__player').data('index');
            console.log('parentElemIndex: ', typeof parentElemIndex)
            // // 1교시 음악
            if(parentElemIndex === 1) {
               audioReset('second-class');
               audioPlay('first-class');
               
               // $(`#${targetMusic}`).find('#activity__cont__player2 .player__play-bt').css({display:'block'}).siblings().css({display: 'none'})
               // return
            } else {
               audioReset('first-class');
               audioPlay('second-class')
               // $(`#${targetMusic}`).find('#activity__cont__player1 .player__play').css({display:'block'}).siblings().css({display: 'none'})
               // return
            }
            $(e.target).closest('.activity__cont__player').siblings().find('.player__play-bt').css({display: 'block'}).siblings().css({display: 'none'});
         } else {
            audioPlay(targetMusic);
         }
         
         $(`section.active .footer-bt-wrap`).addClass('active');
      });
      // 정지버튼 클릭 시
      $('.player__pause-bt').on('click', (e) => {
         const targetElement = $(e.target);
         targetElement.css({display: 'none'}).siblings().css({display: 'block'});
         const targetMusic = targetElement.closest('section').prop('id');
         if(targetMusic === 'activity-finish') {

         } else {
            audioPause(targetMusic);
         }         
         // $(`section.active .footer-bt-wrap`).addClass('active');
      });
      // 다시듣기 클릭 시
      $('.player__replay-bt').on('click', (e) => {
         const targetElement = $(e.target);
         const targetMusic = targetElement.closest('section').prop('id');
         targetElement.closest('li').prev().find('.player__play-bt').css({display: 'none'}).siblings().css({display: 'block'})
         audioReplay(targetMusic);


         // $(`section.active .footer-bt-wrap`).removeClass('active');
      });
      // key 변경
      const quizKey = (data) => {
         let dataKey = ''
         switch(data) {
            case 'first-class-quiz1':
               dataKey='quiz1';
               break;
            case 'first-class-quiz2': 
               dataKey='quiz2';
               break;
            case 'second-class-quiz1': 
               dataKey='quiz3';
               break;
            case 'second-class-quiz2': 
               dataKey='quiz4'
               break;
         }
         return dataKey;
      } 
      // 페이지 이동
      $('.footer__next-bt').on('click', (e)=> {
         const targetElem = $(e.target);
         const secId = targetElem.closest('section').prop('id');
         this.nextSection(secId)

      });
      // 퀴즈 정답 선택
      $('.quiz__choice-bt').on('click', (e)=> {
         const target = $(e.target);
         const targetValue = target.data('value');
         const secId = target.closest('section').prop('id');
         // console.log('target value: ', targetValue, ', sec id: ', secId);
         const dataKey = quizKey(secId);
         // console.log('quiz data: ', this.quizData[dataKey]);
         // console.log('false cnt: ', this.failureCnt);
         
         target.closest('li').addClass('active').siblings().removeClass('active');
         this.quizData[dataKey] = String(targetValue);
          
      });
      // 정답 다시 선택
      $('.quiz__retry-bt').on('click', (e)=>{
         const target = $(e.target);
         const secId = target.closest('section').prop('id');
         const dataKey = quizKey(secId);
         this.quizData[dataKey] = '';
         $(`#${secId} .quiz__choice-list li`).removeClass('active');
      });

      // 정답 확인
      $('.quiz__answer-bt').on('click', (e)=>{
         const target = $(e.target);
         const secId = target.closest('section').prop('id');
         const dataKey = quizKey(secId);
         audioPause(secId);
         $('#popup-audio').prop('src', '').get(0).load(); // 초기화
         // 정답일 경우
         if(this.quizData[dataKey] !== '' && this.answerData[dataKey] == this.quizData[dataKey]) {
            const popupSrc = `./narration/${narrationData.quiz[dataKey].correct}.mp3`;
            $('#popup-audio').prop('src', popupSrc ).get(0).load();
            this.showPopup(popupData[dataKey].correct);
            const accorectNarration = new Narration('popup');
            accorectNarration.audioPlay();
            this.isSuccess[dataKey] = true;
            if($('.popup-overlay').hasClass('hint-overlay')) {
               $('.popup-overlay').removeClass('hint-overlay')
            }
            this.failureCnt = 0;
         }
         // 오답일 경우
         if(this.quizData[dataKey] !== '' && this.answerData[dataKey] !== this.quizData[dataKey]) {
            this.failureCnt += 1;
            let popup1 = '';
            let popup2 = '';
            let audioSrc1 = '';
            let audioSrc2 = '';
            console.log('failure count: ', this.failureCnt);
            if(this.failureCnt === 1) {
               popup1 = popupData.commonWrong1;
               popup2 = popupData[dataKey].hint;
               audioSrc1 =  `./narration/${narrationData.commonWrong1}.mp3`
               audioSrc2 = `./narration/${narrationData.quiz[dataKey].hint}.mp3`;
               this.quizData[dataKey] = '';
               $('main .popup-overlay').addClass('hint-overlay');

            } else if(this.failureCnt === 2){
               popup1 = popupData.commonWrong2;
               popup2 = popupData[dataKey].wrong;
               audioSrc1 = `./narration/${narrationData.commonWrong2}.mp3`;
               audioSrc2 = `./narration/${narrationData.quiz[dataKey].wrong}.mp3`;
               this.failureCnt = 0;
               $('main .popup-overlay').removeClass('hint-overlay');
            }
            $('#popup-audio').prop('src', audioSrc1).get(0).load();;
            console.log('1 failure',$('#popup-audio').prop('src'));
            this.showPopup(popup1);
            const firstFailure = new Narration('popup');
            firstFailure.audioPlay();
            firstFailure.run().then(()=>{
               $('#popup-audio').prop('src', audioSrc2).get(0).load();
               console.log('2 failure', $('#popup-audio').prop('src'));
               this.showPopup(popup2);
               const secondFailure = new Narration('popup');
               secondFailure.audioPlay();
               return secondFailure.run(); 
            })
         }
      });
      // 팝업 닫기
      $('.popup-overlay').on('click', '.quiz__close-bt', (e)=>{
         const popupType = $(e.target).closest('.popup-overlay').hasClass('hint-overlay');
         this.hidePopup();
         // 음원이 재생되고 있을 시
         const isPopupAudio = $('#popup-audio').get(0);
         if(isPopupAudio) {
            isPopupAudio.pause();
         } else {
            console.log('해당 팝업 오디오를 찾지 못했습니다.');
         } 

         audioPause('popup');
         // 다음 화면으로 전환
         console.log('popuptType: ', popupType);
         const currentSecId = $('section.active').prop('id');
         if(!popupType) {
            this.nextSection(currentSecId);
         } else {
            $(`section#${currentSecId}`).find('.quiz__choice-list li').removeClass('active'); 
         }
      })

      // 학습 종료 팝업 show
      $('.close__bt').on('click', ()=>{
         this.showPopup(popupData.finish);
         stopAllAudio();
      });
      // 다시 학습 팝업 show
      $('.activity__replay-bt').on('click', ()=>{
         this.showPopup(popupData.replay)
         stopAllAudio();
      })
      // 이어서 학습히기
      $('.popup-overlay').on('click', '.popup__continue-bt', ()=>{
         const finishId = localStorage.getItem('finishLevel');
         this.hidePopup()
         setTimeout(()=>{
            handleCurrentNav(finishId)
            $(`section#${finishId}`).addClass('active').siblings().removeClass('active');
         }, 1000)
      });
      // 다시 학습히기
      $('.popup-overlay').on('click','.popup__replay-bt', ()=>{
         localStorage.removeItem('finishLevel');
         this.hidePopup();
         setTimeout(()=>{
            $('section#intro').addClass('active').siblings().removeClass('active');
         }, 1000)
      });

      // 다시 학습하지 않기
      $('.popup-overlay').on('click', '.popup__replay-no-bt', ()=>{
         this.hidePopup()
         setTimeout(()=>{
            $('section#intro').addClass('active').siblings().removeClass('active');
         }, 1000)
      })

      // 학습 종료하기
      $('.popup-overlay').on('click','.finish__yes', ()=>{
         this.hidePopup()
         setTimeout(()=>{
            $('section#intro').addClass('active').siblings().removeClass('active');
         }, 1000)
      })
      // 학습 종료하지 않기
      $('.popup-overlay').on('click','.finish__no', ()=>{
         this.hidePopup()
      })
   }
}

$(()=>{
   const correctAnswer = {
      quiz1: '2',
      quiz2: '2',
      quiz3: '3',
      quiz4: '1'
   }
   for(const key in  narrationData.class) {
      const audioElem = `<audio id="${key}-audio" src="./narration/${narrationData.class[key]}.mp3"></audio>`
      $('.audio_wrap').append(audioElem);
   }
   const musicClass = new MusicClass('musicClass', correctAnswer);
   musicClass.run();
   const finishLevel = localStorage.getItem('finishLevel');
   $('section#intro').addClass('active');
   if(finishLevel !== null) {
      switch(finishLevel) {
         case 'activity-finish': 
            $('.popup-overlay').addClass('active');
            $('.popup-overlay').html(popupData.replay);
            break;
         default:
            $('.popup-overlay').addClass('active');
            $('.popup-overlay').html(popupData.continue);
      }

   }
})
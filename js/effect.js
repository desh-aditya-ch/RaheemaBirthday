$(window).load(function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});
$('document').ready(function(){
		var vw;

		// Responsive balloon positioning - same layout, scales with screen size
		function positionBalloons() {
			vw = $(window).width()/2;
			var screenWidth = $(window).width();

			// Scale spacing based on screen size, but keep same relative positions
			var baseSpacing = 100;
			var spacing = screenWidth < 480 ? baseSpacing * 0.7 :
			             screenWidth < 768 ? baseSpacing * 0.8 :
			             baseSpacing;

			$('#b1,#b2,#b3,#b4,#b5,#b6,#b7,#b8').stop();

			// Same desktop positioning logic, just scaled for mobile
			$('#b11').animate({top:240, left: vw-(3.5*spacing)},500);
			$('#b22').animate({top:240, left: vw-(2.5*spacing)},500);
			$('#b33').animate({top:240, left: vw-(1.5*spacing)},500);
			$('#b44').animate({top:240, left: vw-(0.5*spacing)},500);
			$('#b55').animate({top:240, left: vw+(0.5*spacing)},500);
			$('#b66').animate({top:240, left: vw+(1.5*spacing)},500);
			$('#b77').animate({top:240, left: vw+(2.5*spacing)},500);
			$('#b88').animate({top:240, left: vw+(3.5*spacing)},500);
		}

		$(window).resize(function(){
			positionBalloons();
		});

		// Handle orientation change for mobile devices
		$(window).on('orientationchange', function() {
			setTimeout(function() {
				positionBalloons();
			}, 500);
		});

	$('#turn_on').click(function(){
		$('#bulb_yellow').addClass('bulb-glow-yellow');
		$('#bulb_red').addClass('bulb-glow-red');
		$('#bulb_blue').addClass('bulb-glow-blue');
		$('#bulb_green').addClass('bulb-glow-green');
		$('#bulb_pink').addClass('bulb-glow-pink');
		$('#bulb_orange').addClass('bulb-glow-orange');
		$('body').addClass('peach');
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#play').fadeIn('slow');
		});
	});
	$('#play').click(function(){
		var audio = $('.song')[0];
        audio.play();
        $('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').css('backgroud-color','#FFF');
		$('body').addClass('peach-after');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#bannar_coming').fadeIn('slow');
		});
	});

	$('#bannar_coming').click(function(){
		$('.bannar').addClass('bannar-come');

		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#balloons_flying').fadeIn('slow');

		// Show the album photos
		$('.album-photo').fadeIn('slow');

		$('.can-zoom').fadeIn('slow');

		});
	});

	function loopOne() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b1').animate({left:randleft,bottom:randtop},10000,function(){
			loopOne();
		});
	}
	function loopTwo() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b2').animate({left:randleft,bottom:randtop},10000,function(){
			loopTwo();
		});
	}
	function loopThree() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b3').animate({left:randleft,bottom:randtop},10000,function(){
			loopThree();
		});
	}
	function loopFour() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b4').animate({left:randleft,bottom:randtop},10000,function(){
			loopFour();
		});
	}
	function loopFive() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b5').animate({left:randleft,bottom:randtop},10000,function(){
			loopFive();
		});
	}

	function loopSix() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b6').animate({left:randleft,bottom:randtop},10000,function(){
			loopSix();
		});
	}
	function loopSeven() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b7').animate({left:randleft,bottom:randtop},10000,function(){
			loopSeven();
		});
	}
	function loopEight() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b8').animate({left:randleft,bottom:randtop},10000,function(){
			loopEight();
		});
	}

	$('#balloons_flying').click(function(){
		$('.balloon-border').animate({top:-500},8000);
		$('#b1,#b4,#b5,#b7,#b8').addClass('balloons-rotate-behaviour-one');
		$('#b2,#b3,#b6').addClass('balloons-rotate-behaviour-two');
		// $('#b3').addClass('balloons-rotate-behaviour-two');
		// $('#b4').addClass('balloons-rotate-behaviour-one');
		// $('#b5').addClass('balloons-rotate-behaviour-one');
		// $('#b6').addClass('balloons-rotate-behaviour-two');
		// $('#b7').addClass('balloons-rotate-behaviour-one');
		loopOne();
		loopTwo();
		loopThree();
		loopFour();
		loopFive();
		loopSix();
		loopSeven();
		loopEight();

		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#cake_fadein').fadeIn('slow');
		});
	});	

	$('#cake_fadein').click(function(){
		$('.cake').fadeIn('slow');

		// Apply mobile positioning if on mobile device
		if ($(window).width() <= 768) {
			setTimeout(function() {
				$('.cake').css({
					'position': 'fixed',
					'bottom': '80px',
					'left': '50%',
					'transform': 'translateX(-50%)',
					'margin': '0 auto'
				});
			}, 100);
		}

		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#light_candle').fadeIn('slow');
		});
	});

	$('#light_candle').click(function(){
		$('.fuego').fadeIn('slow');
		$(this).fadeOut('slow').promise().done(function(){
			$('#wish_message').fadeIn('slow');
		});
	});

		
	$('#wish_message').click(function(){
		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7,#b8').stop();
		$('#b1').attr('id','b11');
		$('#b2').attr('id','b22')
		$('#b3').attr('id','b33')
		$('#b4').attr('id','b44')
		$('#b5').attr('id','b55')
		$('#b6').attr('id','b66')
		$('#b7').attr('id','b77')
		$('#b8').attr('id','b88')

		// Use responsive positioning (same design, scales for mobile)
		positionBalloons();

		$('.balloons').css('opacity','0.9');
		$('.balloons h2').fadeIn(3000);
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#story').fadeIn('slow');
		});
	});
	
	$('#story').click(function(){
		$(this).fadeOut('slow');
		$('.cake').fadeOut('fast').promise().done(function(){
			$('.message').fadeIn('slow');
		});

		var $messages = $(".message p");   // only inside .message
		var totalMessages = $messages.length;

		function msgLoop(i) {
			if (i < totalMessages - 1) {
				$messages.eq(i).fadeIn('slow').delay(1500).fadeOut('slow').promise().done(function(){
					msgLoop(i + 1);
				});
			} else {
				// Last message stays + cake comes back
				$messages.eq(i).fadeIn('slow').promise().done(function(){
					$('.cake').fadeIn('fast');
				});
			}
		}

		msgLoop(0);
	});

});

// Zoom (lightbox) feature
$('.album-photo').click(function() {
    var src = $(this).attr('src');
    $('#lightbox img').attr('src', src);

    // Force flex only when showing
    $('#lightbox').css('display', 'flex').hide().fadeIn('fast');
});

// Close when clicking outside image
$('#lightbox').click(function(e) {
    if (e.target !== this) return; // only close if background clicked
    $('#lightbox').fadeOut('fast');
});

// ===== MOBILE TOUCH ENHANCEMENTS (NON-INTRUSIVE) =====

// Add haptic feedback for supported devices
function hapticFeedback() {
    if (navigator.vibrate) {
        navigator.vibrate(30);
    }
}

// Simple touch feedback for buttons and interactive elements
$('.btn-primary, .balloons, .album-photo').on('click', function() {
    hapticFeedback();
});

// Optimize animations for mobile devices
if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
    // Improve performance on mobile (EXCLUDING .bannar to preserve initial hidden position)
    $('.balloons, .cake, .bulb').css({
        '-webkit-transform': 'translateZ(0)',
        'transform': 'translateZ(0)',
        '-webkit-backface-visibility': 'hidden',
        'backface-visibility': 'hidden'
    });

    // Ensure banner is properly hidden initially on mobile
    $('.bannar').css({
        '-webkit-transform': 'translate(0px,-500px)',
        '-moz-transform': 'translate(0px,-500px)',
        '-o-transform': 'translate(0px,-500px)',
        '-ms-transform': 'translate(0px,-500px)',
        'transform': 'translate(0px,-500px)'
    }).removeClass('bannar-come');

    // Apply mobile performance optimization to banner ONLY when it's visible
    $(document).on('click', '#bannar_coming', function() {
        setTimeout(function() {
            $('.bannar').css({
                '-webkit-backface-visibility': 'hidden',
                'backface-visibility': 'hidden'
            });
        }, 100);
    });
}

// Handle orientation changes smoothly
$(window).on('orientationchange', function() {
    setTimeout(function() {
        // Recalculate balloon positions after orientation change
        if (typeof positionBalloons === 'function') {
            positionBalloons();
        }

        // Ensure cake is positioned correctly on mobile after orientation change
        if ($(window).width() <= 768) {
            $('.cake').css({
                'position': 'fixed',
                'bottom': '80px',
                'left': '50%',
                'transform': 'translateX(-50%)',
                'margin': '0 auto'
            });
        }
    }, 300);
});


// Optimize audio for iOS devices
$('audio').on('canplay', function() {
    if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        this.load();
    }
});

//alert('hello');
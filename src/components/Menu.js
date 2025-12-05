import $ from 'jquery';

export function initMenu(){
  $(document).ready(function(){
    $('.menu-toggle').on('click', function(){
      $('.nav-items').slideToggle();
    });
  });
}

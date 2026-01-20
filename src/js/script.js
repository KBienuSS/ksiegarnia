{
  'use strict';

  const select = {
    templateOf:{
      book: '#template-book',
    },
    containerOf:{
      book: '.books-list',
      image: '.book__image',
      filters: '.filters',
    }
  };

  const template = {
    book: Handlebars.compile(document.querySelector(select.templateOf.book).innerHTML),
  };

  class BooksList{
    constructor(){
      const thisBook = this;
      thisBook.getElements();
      thisBook.render();
      thisBook.initActions();
    }

    getElements(){
      const thisBook = this;
      thisBook.dom = {};
      thisBook.favoriteBooks = [];
      thisBook.filters = [];
      thisBook.dom.filtersForm = document.querySelector(select.containerOf.filters);
      thisBook.dom.containerOfBooks = document.querySelector(select.containerOf.book);
    }

    render(){
      for(let book of dataSource.books){
        const thisBook = this;

        const generatedHTML = template.book(book);

        thisBook.dom.element = utils.createDOMFromHTML(generatedHTML);

        let styleElement = thisBook.dom.element.querySelector('.book__rating__fill');
        const width = book.rating*10;
        if(book.rating <6){
          styleElement.style.background ='linear-gradient(to bottom,  #fefcea 0%, #f1da36 100%)';
          styleElement.style.width = width + '%';
        } else if(book.rating > 6 && book.rating <= 8){
          styleElement.style.background ='linear-gradient(to bottom, #b4df5b 0%,#b4df5b 100%)';
          styleElement.style.width = width + '%';
        } else if(book.rating > 8 && book.rating <= 9){
          styleElement.style.background ='linear-gradient(to bottom, #299a0b 0%, #299a0b 100%)';
          styleElement.style.width = width + '%';
        } else {
          styleElement.style.background ='linear-gradient(to bottom, #ff0084 0%,#ff0084 100%)';
          styleElement.style.width = width + '%';
        }

        thisBook.dom.containerOfBooks.appendChild(thisBook.dom.element);
      }
    }

    initActions(){
      const thisBook = this;
      thisBook.dom.containerOfImages = thisBook.dom.containerOfBooks.querySelectorAll(select.containerOf.image);

      thisBook.dom.filtersForm.addEventListener('click', function(event){
        const input = event.target;
        if(input.tagName === 'INPUT' &&
          input.getAttribute('type') == 'checkbox' &&
          input.getAttribute('name') == 'filter'
        ){
          if(input.checked){
            thisBook.filters.push(input.getAttribute('value'));
          } else {
            const inputIndex = thisBook.filters.indexOf(input.getAttribute('value'));
            thisBook.filters.splice(inputIndex, 1);
          }
        }
        thisBook.filterBooks();
      });

      thisBook.dom.containerOfBooks.addEventListener('click', function(event){
        event.preventDefault();
      });

      thisBook.dom.containerOfBooks.addEventListener('dblclick', function(event){
        event.preventDefault();
        
        let book = event.target.offsetParent;

        if(event.target.offsetParent.classList.contains('book__image')){
          let id = book.getAttribute('data-id');
          if(!thisBook.favoriteBooks.includes(id)){ 
            book.classList.add('favorite');
            thisBook.favoriteBooks.push(id);
          } else {
            book.classList.remove('favorite');
            const bookIndex = thisBook.favoriteBooks.indexOf(id);
            thisBook.favoriteBooks.splice(bookIndex, 1);
          }
        } 

      });
    }

    filterBooks(){
      const thisBook = this;
      for(let book of dataSource.books){

        let shouldBeHidden = false;

        if(thisBook.filters.includes('adults') && book.details.adults == false){
          shouldBeHidden = true;
        }
        if(thisBook.filters.includes('nonFiction') && book.details.nonFiction == false){
          shouldBeHidden = true;
        }

        const element = document.querySelector('a.book__image[data-id="'+book.id+'"]');

        if(shouldBeHidden == true){
          element.classList.add('hidden');
        } else if (shouldBeHidden == false){
          element.classList.remove('hidden');
        }
      }
      
    }
  }

  const app = {
    init: function(){
      new BooksList();
    }
  };

  app.init();
}
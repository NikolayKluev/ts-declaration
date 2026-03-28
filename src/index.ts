import { getPosts } from './Posts';
import { greet } from './LegacyModule';
import _ from 'lodash';   // библиотека для удобной работы с данными

// гдавная функция приложения
async function main() {
    console.log(greet('TypeScript'));   
    const posts = await getPosts();
    console.log('Posts:', posts);

    const firstPostTitle = _.capitalize(posts[0].title);  // _.capitalize делает первую букву строки заглавной
    console.log('First post title:', firstPostTitle);
}

main();
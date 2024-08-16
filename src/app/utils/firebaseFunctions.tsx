import { getDownloadURL, getStorage, ref as ref_storage, list, uploadBytes, listAll, uploadString } from "firebase/storage";
import { child, getDatabase, ref as ref_database, get, set, onValue  } from "firebase/database";
import { realtimedatabase, storage } from "../../firebase/initFirebase";
import { IPost, IPostList } from "../interfaces/IPost";
import {IUser, IUserList } from '../interfaces/IUser';
import { adultWords } from 'adults-list';
import logo from '../../../public/logo.png';

const database = getDatabase();

export module firebaseFunctions {


    export async function setNewPostInRTD(post: IPost): Promise<string | boolean>{
        return new Promise((resolve, reject) => {
            const imageUrl = post.image;
            const nickname = post.user.nickname;
            const price = 1;
            const country = post.country;
            const state = post.state;
            const indexPostToReplace = post.index;
            let queryRTD = state == country ? `${country}/CountryNicknames/${indexPostToReplace}` : `${country}/${state}/${indexPostToReplace}`; 
            const data = {
                'nickname': nickname,
                'userState': state,
            }
            set(ref_database(database, queryRTD), data)
            .then( async () => {
                await uploadImageOnFirestore(imageUrl, country, state, indexPostToReplace)
                .then( (res) => {
                    resolve(true);  
                });
            } ).catch( (error) => {
                console.log(error);
                reject(error);
            } );
        });
        
    }

    export async function uploadImageOnFirestore(imageUrl: any, countrySelected: string, stateSelected: string, indexPostToReplace: number ): Promise<boolean>{
        return new Promise((resolve, reject) => {
            if(!imageUrl || imageUrl == ""){
                console.log("NULL");
                return;
            } 
            let postImageRef = undefined;
            if(stateSelected === countrySelected){
                postImageRef = ref_storage(storage, "CountryImage" + "/" + countrySelected + "/" + indexPostToReplace + "/" + indexPostToReplace + ".png")
            }else{
                postImageRef = ref_storage(storage, countrySelected + "/" + stateSelected + "/"+ indexPostToReplace + "/" + indexPostToReplace + ".png");
            }

            uploadString(postImageRef, imageUrl , 'data_url')
            .then((snapshot) => {
                console.log('Uploaded a blob or file!');
                resolve(true);
            })
            .catch((error) => {
                console.log(error);
                reject(error);
            });
        });
    }

    export async function getPriceFromRTD(country: string, state: string, indexOfPost: number, setPrice: any){
        const starCountRef = ref_database(database, country + "/" + state + "/" + indexOfPost + "/price");
        onValue(starCountRef, (snapshot) => {
            const data = snapshot.val();
            setPrice(data);
        });
    }

    export async function checkAllInputFromUser(post: IPost) {
        const image = post.image;
        const nickname = post.user.nickname;
        const price = 1;
        const countrySelected = post.country;
        const stateSelected = post.state;
        if (!image || nickname === "" || !nickname || !price || !countrySelected || !stateSelected) {
            console.log("ERROR: empty input");
            return false;
        }

        try {
            const nicknameExists = await checkNicknameAlreadyExists(nickname);
            if (nicknameExists) {
            console.log("NICKNAME: " + nickname + " wrong");
            return false;
            }

            const imageIsInappropriate = await checkInappropriateImageWithAWS(image);
            if (imageIsInappropriate) {
                console.log("IMAGE INAPPROPRIATE");
                return false;
            }

            console.log("IMAGE OK and nickname OK");
            return true;
        } catch (error) {
            console.log("Error:", error);
            return false;
        }
    }

    export async function checkNicknameAlreadyExists(nickname: string){
        const citiesRef = ref_database(database, 'cities');
        const snapshot = await get(citiesRef);
        const cities = snapshot.val();
        const nicknames = [];
        for (const city in cities) {
            const posts = cities[city];
            for (const post of posts) {
            if(nickname === post.user.nickname){
                console.log(nickname + " e uguale a " + post.user.nickname)
                return true;
            }
            }
        }
        const isNicknameInappropriate = await checkNicknameForInappropriateWords(nickname);
        if(isNicknameInappropriate){
            console.log("NICKNAME INAPPROPRIATE");
            return true;
        }
        return false;
    }

    export async function checkInappropriateImageWithAWS(selectedFile: any) {
        /* Remove return in production */
        return false;
        if (selectedFile) {
            const arrayBuffer = await selectedFile.arrayBuffer();
            const byteArray = new Uint8Array(arrayBuffer);
            const buffer = Buffer.from(byteArray);

            try {
            const response = await fetch('/.netlify/functions/awsCheckImage', {
                method: 'POST',
                body: JSON.stringify(buffer),
            });
        
            if (response.ok) {
                const data = await response.json();
                console.log(data.ModerationLabels);
                if(data.ModerationLabels == "" || data.ModerationLabels == null || data.ModerationLabels.length == 0){
                console.log("IMMAGINE OK");
                return false;
                }else{
                console.log("IMMAGINE INAPPROPRIATE");
                return true;
                }
            } else {
                console.error('Upload failed:', response.statusText);
            }
            } catch (error: any) {
            console.error('Upload failed:', error.message);
            }
        }
    }

    export function checkNicknameForInappropriateWords(nickname: string) {
        return adultWords.some((word) => word === nickname);
    }

    /* GET FROM DB FUNCTIONS */

    export async function getImageOfPostFromDb(country: string, state: string, indexOfPost: number) {
        // Create a reference to the directory you want to list
        let listRef = undefined;
        if(country === state){
            listRef = ref_storage(storage, "CountryImage" + "/" + country + "/" + indexOfPost + "/");
        }else{
            listRef = ref_storage(storage, country + "/" + state + "/" + indexOfPost + "/");
        }
        
        if(country === "" || state === ""|| country === undefined || state === undefined || indexOfPost === undefined){
            throw new Error("Country, city or index of post not found");
        }
        //console.log("Cerco " + country + "/" + state + "/" + indexOfPost + "/");
    
        try {
            const result = await listAll(listRef); // List all items in the directory
            if (result.items.length > 0) {
                // If there are items in the directory, get the download URL of the first one
                const firstImage = result.items[0];
                const downloadURL = await getDownloadURL(firstImage);
                return downloadURL;
            } else {
                return logo.src; // Or handle this case as needed
            }
        } catch (error) {
            console.error("Error getting image:", error);
            throw error; // You may want to handle the error in a more appropriate way
        }
    }  

    // if state and country are the same, get Country Nicknames
    export async function getNicknameFromRTD(country: string, state: string, indexOfPost: number): Promise<IUserList> {
        const starCountRef = ref_database(realtimedatabase);
    
        let queryRTD = undefined;
        if (country === state) {
            queryRTD = `${country}/CountryNicknames/${indexOfPost}`;
        } else {
            queryRTD = `${country}/${state}/${indexOfPost}`;
        }
    
        const users: IUserList = { users: [] };
    
        try {
            const snapshot = await get(child(starCountRef, queryRTD));
            if (snapshot.exists()) {
                const user: IUser = { nickname: snapshot.val().nickname, state: snapshot.val().userState, country: country };
                users.users.push(user);
            } else {
                const user: IUser = { nickname: "Be the first to post", state: "USA", country: "USA" };
                users.users.push(user);
                // In questo caso, potresti scegliere se restituire un array vuoto o un messaggio di errore, a seconda delle tue esigenze.
            }
        } catch (error) {
            console.error(error);
            // Qui puoi gestire l'errore in base alle tue esigenze, ad esempio lanciando un'eccezione o restituendo un valore predefinito.
        }

        return users;
    }
    

    export async function getPostsFromFb(countrySelected: string, stateSelected: string): Promise<IPostList> {
        const newPosts: IPostList = { posts: [] };

        const userListPromises = Array.from({ length: 4 }, (_, i) => getNicknameFromRTD(countrySelected, stateSelected, i));
    
        const imagePromises = Array.from({ length: 4 }, (_, i) => getImageOfPostFromDb(countrySelected, stateSelected, i));
    
        try {
            const userList = await Promise.all(userListPromises);
            const images = await Promise.all(imagePromises);
        
            for (let i = 0; i < 4; i++) {
                const image = images[i];
                const nickname = userList[i].users[0].nickname;
                if (image !== undefined) {
                    const user: IUser = { nickname: nickname, state: stateSelected, country: countrySelected};
                    const newPost = { index: i, image: image as string, user, state: stateSelected, country: countrySelected};
                    newPosts.posts.push(newPost);
                } else {
                    const user: IUser = { nickname: "Be the first to post", state: stateSelected, country: countrySelected};
                    const newPost = { index: i, image: logo.src, user, state: stateSelected, country: countrySelected};
                    newPosts.posts.push(newPost);
                }
            }
        
            // Creiamo un nuovo oggetto IPostList per garantire l'aggiornamento
            const updatedPosts: IPostList = { posts: [...newPosts.posts] };
            return updatedPosts;
        } catch (error) {
            console.error("Error getting posts:", error);
            return { posts: [] };
        }
    }
}
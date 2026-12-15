import {test,expect} from '@playwright/test';
import { title } from 'node:process';

    test('Custom request headers',async({request})=>{

        const response = await request.post('https://dummyjson.com/posts/add',{
            headers:{
                'content-type': 'application/json',
                'accept' : 'application/json'
            },
            data: {
                "title": "Playwright API Testing",
                "body": "Learning custom request headers",
                "userId": 1
                }
        });
        expect(response.status()).toBe(201);
        const responsebody = await response.json();
        const requestbody = {title: 'Playwright API Testing', 
            body:'Learning custom request headers', userId  :1};
        expect(responsebody.title).toEqual(requestbody.title);
        expect(responsebody.userId).toEqual(requestbody.userId);
        expect(responsebody.body).toBe(requestbody.body);
        expect(response.headers()['content-type']).toContain('application/json');

    });
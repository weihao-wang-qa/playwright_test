
import {
    expect,
    type Dialog,
    type Download,
    type FileChooser,
    type Page,
    type Locator

} from '@playwright/test'

type AriaRole = Parameters<Page['getByRole']>[0];

type PageScreenshotOptions = {
    path?:string;
    fullPage?:boolean;
};

type LocatorScreenshotOptions = {
    path?:string;
};

export class BasePage{

  constructor (protected readonly page: Page){};

  GetByRole (role: AriaRole, name?:string|RegExp,exact?:boolean): Locator {
      return this.page.getByRole(role,{name,exact})
  }

  GetByLabel (label:string):Locator{
    return this.page.getByLabel(label,{exact:true});
  }

  GetByLocator(locator:string):Locator{
     return this.page.locator(locator);
  }

  GetByPlaceHolder(placeHolder:string):Locator{
    return this.page.getByPlaceholder(placeHolder,{exact:true});
  }

  GetByText(text:string):Locator{
    return this.page.getByText(text,{exact: true});
  }

  GetByTestId(testId:string):Locator{
    return this.page.getByTestId(testId);
  }

  GetByCss(CssSelector:string):Locator{
    return this.page.locator(CssSelector);
  }


  FilterByText(locator:Locator , text:string|RegExp):Locator{
     return locator.filter({hasText:text});
  }

  FilterByNotText(locator:Locator , text:string):Locator{
     return locator.filter({hasNotText:text});
  }

  FilterByLocator(locator:Locator, innerLocator:Locator):Locator{
    return locator.filter({has:innerLocator});
  }

  FilterByNotLocator(locator:Locator, innerLocator:Locator):Locator{
     return locator.filter({hasNot:innerLocator});
  }

// 常用操作

  async click(locator:Locator):Promise<void>{
    await locator.click();
  } 

  async fill(locator:Locator , text:string):Promise<void>{
    await locator.fill(text);
  }

  async check(locator:Locator):Promise<void>{
    await locator.check();
  }

 async uncheck(locator:Locator):Promise<void>{
    await locator.uncheck();
 }

 async press(locator:Locator, key:string):Promise<void>{
    await locator.press(key);
 }

 async selectByValue(locator:Locator,key:string):Promise<void>{
    await locator.selectOption(key);
 }

 async selectByText(locator:Locator, label:string):Promise<void>{
    await locator.selectOption({label});
 }

 async hover(locator:Locator):Promise<void>{
    await locator.hover();
 }

  async clear(locator:Locator):Promise<void>{
    await locator.clear();
 }

  waitForLocator(
     locator:Locator,
     option?:Parameters<Locator['waitFor']>[0] 
  ):ReturnType<Locator['waitFor']>{
    return locator.waitFor(option);
  }

   waitForTimeout(timeout: number):Promise<void>{
    return this.page.waitForTimeout(timeout);
   }

   //文案提取
   GetTextContent(locator:Locator):ReturnType<Locator['textContent']>{
    return locator.textContent();
   }

   GetAllTextContents(locator:Locator):ReturnType<Locator['allTextContents']>{
    return locator.allTextContents();
   }
   
   GetInputValue(locator:Locator):ReturnType<Locator['inputValue']> {
     return locator.inputValue();
   }

   GetAttribute (
     locator: Locator,
     name: string
   ): ReturnType<Locator['getAttribute']> {
    return locator.getAttribute(name);

   }

   GetPageTitle():ReturnType<Page['title']>{
    return this.page.title();
   }

   // 上传文件
   async SetInputFile(locator : Locator , files : string | string[]):Promise<void> {
    await locator.setInputFiles(files);
   }
    
   async chooseFiles(
      trigger:() => Promise<void>,
      files: Parameters<FileChooser['setFiles']>[0]    
   ): Promise<void>{
    const [fileChooser] = await Promise.all([
        this.page.waitForEvent('filechooser'),
        trigger()
    ])
      await fileChooser.setFiles(files);
   }



    async WaitForDownLoad(
    trigger: () => Promise<void>
    ):Promise<Download>{
        const [download] = await Promise.all([
        this.page.waitForEvent('download'),
        trigger()   
        ])
        return download
    }


    async ScrollIntoViewIfNeed(locator:Locator):Promise<void>{
        await locator.scrollIntoViewIfNeeded();
    }

    async dbclick(locator:Locator):Promise<void>{
        await locator.dblclick();
    }

    async focus(locator:Locator):Promise<void>{
        await locator.focus();
    }

    async dragTo(fromlocator: Locator , toLocator:Locator){
       await fromlocator.dragTo(toLocator);
    }

    async boundingBox(locator : Locator):ReturnType<Locator['boundingBox']>{
        return locator.boundingBox();
    }

    // 常用断言
    async assertEqual<T>(
        actual: T ,
        expected:T ,
        option:boolean = false
    ):Promise<void>{
        if (option){
            expect.soft(actual as any).toEqual(expected);
            return;
        }
        
        expect(actual as any).toEqual(expected);
    }


        async assertChecked<T>(
        actual: T ,
        checked = true ,
        option: boolean = false
    ):Promise<void>{
        if (option){
            expect.soft(actual as any).toBeChecked({checked});
            return;
        }
        
        expect(actual as any).toBeChecked({checked});
    }


     async assertHaveText<T>(
        locator: Locator ,
        text: string | RegExp | Array< string| RegExp>,
        option: boolean = false
    ):Promise<void>{
        if (option){
            expect.soft(locator).toHaveText(text);
            return;
        }
        
        expect(locator).toHaveText(text);
    }

   // 鼠标操作
   async MouseMove(x:number, y:number): Promise<void>{
       await this.page.mouse.move(x,y);
   }

   async MouseDown(): Promise<void>{
       await this.page.mouse.down() ;
   }

   async MouseUp(): Promise<void>{
       await this.page.mouse.up() ;
   }

   async MouseClick(x:number, y:number): Promise<void>{
       await this.page.mouse.click(x,y);
   }

   async MouseDbClick(x:number, y:number): Promise<void>{
       await this.page.mouse.dblclick(x,y);
   }

   async MouseWheel(x:number, y:number): Promise<void>{
       await this.page.mouse.wheel(x,y);
   }

   FrameLocator(
     selector:string
   ):ReturnType<Page['frameLocator']>{
      
    return this.page.frameLocator(selector);
   }

   async waitForNewPage(
    action:()=>Promise<void>
   ):Promise<Page>{
      
    
    //浏览器新窗口
    const [newpage] = await Promise.all([
        this.page.waitForEvent('popup'),
        action()
    ])
        await newpage.waitForLoadState();
        return newpage     
   }

   //弹窗操作
   async withDialog<T>(
    trigger: () => Promise<void>,
    handle:(dialog:Dialog) => Promise<T>
   ):Promise<T>{

    const [result] = await Promise.all([
        this.page.waitForEvent('dialog').then(handle),
        trigger()
    ])
    return result
   }

   AcceptDialog( trigger: () => Promise<void>): Promise<void>{
    return this.withDialog(trigger,dialog=>dialog.accept());
   }

    DismissDialog( trigger: () => Promise<void>): Promise<void>{
    return this.withDialog(trigger,dialog=>dialog.dismiss());
   }
   

    SendDialogText( trigger: () => Promise<void>, text:string): Promise<void>{
    return this.withDialog(trigger,dialog=>dialog.accept(text));
   }


   DissmissDialogAndGetMessage(
     trigger:()=>Promise<void>
   ):Promise<string>{
    return this.withDialog(trigger, async dialog=>{
         const message = dialog.message();
         await dialog.dismiss();
         return message
    });
   }


   async NavigateTo(url:string): Promise<void>{
        await this.page.goto(url);
   }


   // 页面刷新
   Reload(
    options?:Parameters<Page['reload']>[0]
   ):ReturnType<Page['reload']>{    
    return this.page.reload(options);
   }

  //返回上一页
  GoBack(
    options?:Parameters<Page['goBack']>[0]
  ):ReturnType<Page['goBack']>{
    return this.page.goBack(options);
  }

  // 等待URL匹配
  WithForURL(
    url:Parameters<Page['waitForURL']>[0],
    options?:Parameters<Page['waitForURL']>[1]
  ): ReturnType<Page['waitForURL']>{
      return this.page.waitForURL(url,options);
  }


  // 等待接口响应
  WaitForResponse(
    urlPredicdicate:
  ){}





}


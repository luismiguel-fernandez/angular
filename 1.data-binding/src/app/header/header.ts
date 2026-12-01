import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header',
  styles: `
      * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    header {
      width: 100%;
      background: #171717;
      color: white;
      padding: 20px 40px;
      display: flex;
      align-items: center;
      gap: 18px;
      border-bottom: 3px solid #e63946;
    }

    .logo {
      font-size: 42px;
    }

    .titulo {
      font-family: Arial, sans-serif;
    }

    .titulo h1 {
      font-size: 28px;
      color: #ffffff;
      letter-spacing: 2px;
    }

    .titulo p {
      font-size: 13px;
      color: #bbbbbb;
      margin-top: 5px;
    }

    @media (max-width: 600px) {
      header {
        padding: 15px 20px;
      }

      .logo {
        font-size: 32px;
      }

      .titulo h1 {
        font-size: 21px;
      }
    }
    `,
  templateUrl: './header.html',
})
export class Header {}

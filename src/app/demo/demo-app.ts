import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Shell } from '../layout/shell/shell';
import { DemoBar } from './demo-bar/demo-bar';

@Component({
  imports: [RouterOutlet, Shell, DemoBar],
  selector: 'app-root',
  templateUrl: './demo-app.html',
})
export class DemoApp {}

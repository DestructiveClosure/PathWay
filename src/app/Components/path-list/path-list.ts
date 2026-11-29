import { Component, computed, inject, input, OnInit, output, signal } from '@angular/core';
import { Path } from '../../Shared/Models/path';
import { PathCard } from '../path-card/path-card';
import { PathService } from '../../Services/path-service';
import { PATH_CONFIG } from '../../Shared/path-config';
import { HttpClient } from '@angular/common/http';
import { PathApi, toPath  } from '../../Services/path-api';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  imports: [PathCard, MatPaginatorModule],
  selector: 'app-path-list',
  styleUrl: './path-list.scss',
  templateUrl: './path-list.html',
})
export class PathList implements OnInit {

  protected pathServ = inject(PathService);
  protected pathCount = this.pathServ.pathCount;
  // protected pathList = this.pathServ.pathList;
  private api = inject(PathApi);
  protected pageIndex = signal(0);
  protected pageSize = signal(10);

  protected pathList = this.pathServ.pathList;
  // protected apiPaths = this.api.paths;

  protected apiPaths = this.api.pagedPaths(this.pageIndex, this.pageSize);

  // Paginator state

  
  
  ngOnInit(): void {
    console.log(`Characters: ${this.pathList}`)
  }
  
  
  protected favourites = signal<number[]>([]);

  // Mapping to our model with existing toPath helper function
  protected pagePaths = computed(() =>
    this.apiPaths.value().items.map(toPath)
  );

  protected onPathOpen(path: Path): void{
    console.log(`Path opened: `, path);
  }

  protected toggleFavourite(id: string): void {
    console.log(`Toggled favourite ${id}`);
  }

  onPathRemove(path: Path): void{
    this.pathServ.removePath(path._id);
  }
  // Paginator onPage event
  // FINISHED: Pagination Step 1
  protected onPage(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }
}

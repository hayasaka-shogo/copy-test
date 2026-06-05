class GoogleDrive {
  constructor({ dir, fileName, json }) {
    this.dir = dir;
    this.fileName = fileName;
    this.json = json;
  }

  export() {
    this._createFile();
  }

  _getTargetDir() {
    const folders = this.dir.split("/");
    let targetDir = DriveApp.getRootFolder();
    for (let i = 0; i < folders.length; i++) {
      if (folders[i] === "") continue;
      const foldersIterator = targetDir.getFoldersByName(folders[i]);
      if (foldersIterator.hasNext()) {
        targetDir = foldersIterator.next();
      } else {
        targetDir = targetDir.createFolder(folders[i]);
      }
    }
    return targetDir;
  }

  _getFileContents(json) {
    const contents = `{$jsonData = '${json}'}\n{$templateData = json_decode($jsonData, true)}`;
    return contents;
  }

  _createFile() {
    const targetDir = this._getTargetDir();
    
    // Googleドライブは同名ファイルが複数存在できるため、whileで全てゴミ箱へ
    const targetFiles = targetDir.getFilesByName(this.fileName);
    while (targetFiles.hasNext()) {
      targetFiles.next().setTrashed(true);
    }
    
    // 新しいファイルを作成
    targetDir.createFile(this.fileName, this._getFileContents(this.json));
  }
}
$ProjectVersion=npm version patch --no-git-tag-version;
if($ProjectVersion -match 'Error:')
{
    Write-Host "Project Not Build"
    return;
}
else
{
    $ProjectVersion=$ProjectVersion.replace("v", "");
    Write-Host "VersioningStep----------New Version is : "$ProjectVersion"----------"
}

$commandAnswer=ng build;
if($commandAnswer -match 'Error:')
{
    Write-Host "Project Not Build"
    return;
}
else
{
    Write-Host "Step1----------Project Build----------"
}
    
$commandAnswer = docker ps 2>&1;
if ($commandAnswer -match '^(?!error)') {
    Write-Host "Step2----------Docker is running----------"
}
else {
    Write-Host "Starting Docker Desktop...."
    & "C:\Program Files\Docker\Docker\Docker Desktop.exe"
    Write-Host "Loading..."
    Timeout /T 30
    Write-Host "Step2----------Docker is running----------"
}

$commandAnswer = docker build -t sms-center:$ProjectVersion .;
if ($commandAnswer -match '^(?!error)') {
    Write-Host "Step3----------Docker Build Compeleted----------"
}
else {
    Write-Host "Error**********Docker not running**********"
    return;
}

$commandAnswer = docker stop sms-center;
$commandAnswer =docker rm sms-center;
if ($commandAnswer -match '^(?!error)') {
    Write-Host "Step4----------Docker Last Version Stop And Delete ----------"
}
else {
    Write-Host "Error*-*-*-*-*-*-*-*-*-*-Cannot Find Last Version*-*-*-*-*-*-*-*-*-*-"
}

$commandAnswer =docker run -d -p 90:80 --name sms-center sms-center:$ProjectVersion;
Write-Host $commandAnswer
if ($commandAnswer -match '^(?!error)') {
    Write-Host "Step5----------Docker Run New Version Compeleted----------"
}
else {
    Write-Host "Error**********Docker Run New Version has error**********"
    return;
}

$commandAnswer =docker save --output sms-center-v$ProjectVersion.tar sms-center:$ProjectVersion;
$commandAnswer =Copy-Item -Path D:\Develop\SMSCenter\sms-center-v$ProjectVersion.tar -Destination \\192.168.0.1\Public\Kalanaki\adak\docker\sms-center-v$ProjectVersion.tar;
$commandAnswer =Remove-Item .\sms-center-v$ProjectVersion.tar;

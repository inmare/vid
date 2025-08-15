import "./style.css";

class Vector2 {
  constructor(public x: number, public y: number) {}

  add(other: Vector2): Vector2 {
    return new Vector2(this.x + other.x, this.y + other.y);
  }

  subtract(other: Vector2): Vector2 {
    return new Vector2(this.x - other.x, this.y - other.y);
  }

  multiply(scalar: number): Vector2 {
    return new Vector2(this.x * scalar, this.y * scalar);
  }

  divide(scalar: number): Vector2 {
    return new Vector2(this.x / scalar, this.y / scalar);
  }
}

class Project {
  constructor(
    public name: string,
    public duration: number,
    public size: Vector2,
    public frameRate: number
  ) {}
}

const project = new Project("My Project", 120, new Vector2(1920, 1080), 30);

const currentFrame = document.getElementById(
  "current-frame"
) as HTMLSpanElement;
const allFrame = document.getElementById("all-frame") as HTMLSpanElement;

currentFrame.textContent = "0";
allFrame.textContent = project.duration.toString();

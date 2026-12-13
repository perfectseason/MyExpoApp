// import { Component } from "react";
// import { Text } from "react-native";

// class Counter extends Component {
//   state = {
//     count: 0,
//     imageUrl: "https://picsum.photos/200",
//     tags: ["tag1", "tag2", "tag3"],
//   };
//   render() {
//     let classes = this.getBadgeClasses();


//     return (
//       <div>
//         <img src={this.state.imageUrl} alt="Random" />
//         <button>Increament</button>
//         <span className={this.getBadgeClasses()}>
//           {this.formatCount()}
//         </span>
//         <Text>My Counter App</Text>
//         <ul>
//             {this.state.tags.map(tag => <li>{ tag }</li>)}
//         </ul>
//       </div>
//     );
//   }
//     getBadgeClasses() {
//         let classes = "badge m-2 badge-";
//         classes += this.state.count === 0 ? "warning" : "primary";
//         return classes;
//     }

//   formatCount() {
//     const { count } = this.state;
//     return count === 0 ? "Zero" : count;
//   }
// }

// export default Counter;






import { Component } from "react";
import {
  View,
  Text,
  Image,
  Button,
  StyleSheet,
} from "react-native";

class Counter extends Component {
  state = {
    count: 0,
    imageUrl: "https://picsum.photos/200",
    tags: ["tag1", "tag2", "tag3"],
  };

  handleIncrement = () => {
    this.setState({ count: this.state.count + 1 });
  };

  getBadgeClasses() {
    return this.state.count === 0
      ? styles.warning
      : styles.primary;
  }

  formatCount() {
    const { count } = this.state;
    return count === 0 ? "Zero" : count;
  }

  render() {
    return (
      <View style={styles.container}>
        <Image
          source={{ uri: this.state.imageUrl }}
          style={styles.image}
        />

        <Button
          title="Increment"
          onPress={this.handleIncrement}
        />

        <Text style={[styles.badge, this.getBadgeClasses()]}>
          {this.formatCount()}
        </Text>

        <Text style={styles.heading}>
          My Counter App
        </Text>

        {this.state.tags.map((tag, index) => (
          <Text key={index} style={styles.tag}>
            {tag}
          </Text>
        ))}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 15,
  },
  badge: {
    padding: 10,
    margin: 10,
    borderRadius: 5,
    color: "white",
  },
  warning: {
    backgroundColor: "orange",
  },
  primary: {
    backgroundColor: "blue",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 15,
  },
  tag: {
    padding: 5,
    fontSize: 16,
  },
});

export default Counter;
